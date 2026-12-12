import React, { useEffect, useState } from 'react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import {
  fetchCompanionMetrics,
  fetchGitHubSnapshot,
  pingCompanionBridge,
} from '@/services/sync/integrationService';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';
import {
  PixelActivityIcon,
  PixelChipIcon,
  PixelGithubIcon,
  PixelGlobeIcon,
  PixelWifiOffIcon,
} from '@/components/ui/PixelIcons';

interface BatteryStateInfo {
  supported: boolean;
  levelPct?: number;
  charging?: boolean;
}

export const SystemMonitorWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const integrations = useBoardStore((s) => s.settings.integrations);
  const companionConnected = useBoardStore((s) => s.companionConnected);
  const setCompanionConnected = useBoardStore((s) => s.setCompanionConnected);
  const companionMetrics = useBoardStore((s) => s.companionMetrics);
  const setCompanionMetrics = useBoardStore((s) => s.setCompanionMetrics);
  const githubTelemetry = useBoardStore((s) => s.githubTelemetry);
  const setGitHubTelemetry = useBoardStore((s) => s.setGitHubTelemetry);

  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [storageText, setStorageText] = useState<string>('...');
  const [storagePct, setStoragePct] = useState<number>(0);
  const [battery, setBattery] = useState<BatteryStateInfo>({ supported: false });
  const [pinging, setPinging] = useState(false);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if (navigator.storage?.estimate) {
      void navigator.storage.estimate().then((est) => {
        const usage = est.usage ?? 0;
        const quota = est.quota ?? 0;
        const usedMb = (usage / (1024 * 1024)).toFixed(1);
        const quotaGb = (quota / (1024 * 1024 * 1024)).toFixed(1);
        setStorageText(`${usedMb} MB / ${quotaGb} GB`);
        if (quota > 0) {
          setStoragePct(Math.min(100, Math.max(1, Math.round((usage / quota) * 100))));
        }
      });
    } else {
      setStorageText('IndexedDB Local');
    }

    const nav = navigator as Navigator & {
      getBattery?: () => Promise<{ level: number; charging: boolean }>;
    };
    if (typeof nav.getBattery === 'function') {
      void nav
        .getBattery()
        .then((b) => {
          setBattery({
            supported: true,
            levelPct: Math.round(b.level * 100),
            charging: b.charging,
          });
        })
        .catch(() => setBattery({ supported: false }));
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  useEffect(() => {
    const user = integrations.githubUsername.trim();
    if (!user) {
      setGitHubTelemetry(null);
      return;
    }
    const controller = new AbortController();
    void fetchGitHubSnapshot(user, false, controller.signal).then((snap) => {
      if (snap) setGitHubTelemetry(snap);
    });
    return () => controller.abort();
  }, [integrations.githubUsername, setGitHubTelemetry]);

  useEffect(() => {
    if (!companionConnected) return;
    const poll = async () => {
      const m = await fetchCompanionMetrics(integrations.companionUrl);
      if (m) setCompanionMetrics(m);
    };
    void poll();
    const timer = window.setInterval(() => void poll(), 15000);
    return () => window.clearInterval(timer);
  }, [companionConnected, integrations.companionUrl, setCompanionMetrics]);

  const handleManualCheck = async () => {
    setPinging(true);
    const ok = await pingCompanionBridge(integrations.companionUrl);
    setCompanionConnected(ok);
    if (ok) {
      const metrics = await fetchCompanionMetrics(integrations.companionUrl);
      setCompanionMetrics(metrics);
    } else {
      setCompanionMetrics(null);
    }
    if (integrations.githubUsername.trim()) {
      const snap = await fetchGitHubSnapshot(integrations.githubUsername, true);
      if (snap) setGitHubTelemetry(snap);
    }
    setPinging(false);
  };

  const navExtras = navigator as Navigator & { deviceMemory?: number };
  const cpuCores = navigator.hardwareConcurrency ?? 'N/A';
  const deviceMemory = navExtras.deviceMemory
    ? `~${navExtras.deviceMemory} GB`
    : 'WebView2 / Browser';

  return (
    <WidgetContainer
      widget={widget}
      title={t.systemMonitor.title}
      headerBgClass="bg-[#2B4C7E]"
      headerTextClass="text-[#EEF4FF]"
      ditherTone="blue"
      icon={<PixelActivityIcon className="w-4 h-4 text-[#EEF4FF]" />}
    >
      <div className="flex-1 min-h-0 overflow-y-auto pixel-scroll p-3 grid grid-cols-1 gap-2">
        <div className="flex items-center justify-between px-3 py-2 bg-[#1E2229] border-2 border-black">
          <span className="flex items-center gap-2 font-label text-[10px] text-[#E2E6EC]">
            {online ? (
              <PixelGlobeIcon className="w-3.5 h-3.5 text-[#6E9B3B]" />
            ) : (
              <PixelWifiOffIcon className="w-3.5 h-3.5 text-[#E04F44]" />
            )}
            NET
          </span>
          <span
            className={`font-label text-[10px] ${
              online ? 'text-[#6E9B3B]' : 'text-[#E04F44]'
            }`}
          >
            {online ? t.systemMonitor.networkOnline : t.systemMonitor.networkOffline}
          </span>
        </div>

        <div className="px-3 py-2 bg-[#1E2229] border-2 border-black space-y-1">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-label text-[10px] text-[#E2E6EC]">
              <PixelChipIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
              {companionMetrics?.cpuUsagePct !== undefined
                ? t.systemMonitor.cpuUsage
                : t.systemMonitor.cpuCores}
            </span>
            <span className="font-label text-[11px] text-[#E09F3E] tabular-nums">
              {companionMetrics?.cpuUsagePct !== undefined
                ? `${companionMetrics.cpuUsagePct}% (${cpuCores}T)`
                : cpuCores}
            </span>
          </div>
          {companionMetrics?.cpuUsagePct !== undefined && (
            <div className="w-full h-1.5 bg-[#121417] border border-black overflow-hidden">
              <div
                className="h-full pixel-progress-fill"
                style={{ width: `${Math.min(100, companionMetrics.cpuUsagePct)}%` }}
              />
            </div>
          )}
        </div>

        <div className="px-3 py-2 bg-[#1E2229] border-2 border-black space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] text-[#E2E6EC]">
              {companionMetrics?.ramUsedGb !== undefined
                ? t.systemMonitor.ramUsage
                : t.systemMonitor.deviceMemory}
            </span>
            <span className="font-label text-[10px] text-[#E2E6EC] tabular-nums">
              {companionMetrics?.ramUsedGb !== undefined &&
              companionMetrics?.ramTotalGb !== undefined
                ? `${companionMetrics.ramUsedGb} / ${companionMetrics.ramTotalGb} GB`
                : deviceMemory}
            </span>
          </div>
          {companionMetrics?.ramUsedGb !== undefined &&
            companionMetrics?.ramTotalGb !== undefined &&
            companionMetrics.ramTotalGb > 0 && (
              <div className="w-full h-1.5 bg-[#121417] border border-black overflow-hidden">
                <div
                  className="h-full pixel-progress-fill"
                  style={{
                    width: `${Math.min(
                      100,
                      Math.round((companionMetrics.ramUsedGb / companionMetrics.ramTotalGb) * 100)
                    )}%`,
                  }}
                />
              </div>
            )}
        </div>

        <div className="px-3 py-2 bg-[#1E2229] border-2 border-black space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-label text-[10px] text-[#E2E6EC]">
              {t.systemMonitor.browserStorage}
            </span>
            <span className="font-label text-[10px] text-[#D4ECA2] tabular-nums">{storageText}</span>
          </div>
          {storagePct > 0 && (
            <div className="w-full h-1.5 bg-[#121417] border border-black overflow-hidden">
              <div
                className="h-full pixel-progress-fill"
                style={{ width: `${storagePct}%` }}
              />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-3 py-2 bg-[#1E2229] border-2 border-black">
          <span className="font-label text-[10px] text-[#E2E6EC]">
            {t.systemMonitor.battery}
          </span>
          <span className="font-label text-[10px] text-[#E09F3E]">
            {battery.supported
              ? `${battery.levelPct}%${battery.charging ? ' [CHG]' : ''}`
              : t.systemMonitor.batteryUnavailable}
          </span>
        </div>

        <div className="px-3 py-2 bg-[#1E2229] border-2 border-black space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-label text-[10px] text-[#E2E6EC]">
              <PixelGithubIcon className="w-3.5 h-3.5 text-[#E09F3E]" />
              {t.systemMonitor.githubTelemetry}
            </span>
            {githubTelemetry ? (
              <a
                href={githubTelemetry.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[9px] text-[#22D3EE] hover:underline truncate max-w-[165px]"
              >
                {githubTelemetry.username} ({githubTelemetry.publicRepos})
              </a>
            ) : (
              <span className="font-label text-[9px] text-[#9BA3B0]">
                {t.systemMonitor.githubNotSet}
              </span>
            )}
          </div>
          {githubTelemetry && (githubTelemetry.repos?.length ?? 0) > 0 && (
            <div className="flex flex-wrap gap-1 pt-1 border-t border-[#323844]">
              {githubTelemetry.repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-[9px] px-1.5 py-0.5 bg-[#121417] border border-black text-[#E2E6EC] hover:border-[#22D3EE] truncate max-w-[130px]"
                  title={`${repo.name}${repo.language ? ` (${repo.language})` : ''}`}
                >
                  {repo.name} ★{repo.stars}
                </a>
              ))}
            </div>
          )}
        </div>

        <div
          className={`flex items-center justify-between gap-2 px-3 py-2 border-2 border-black ${
            companionConnected ? 'bg-[#2D3A14]' : 'bg-[#1E2229]'
          }`}
        >
          <span className="font-label text-[10px] text-[#D4ECA2] truncate">
            {t.systemMonitor.companionStatus}:{' '}
            {companionConnected
              ? t.systemMonitor.companionConnected
              : t.systemMonitor.companionDisconnected}
          </span>
          <button
            type="button"
            onClick={() => void handleManualCheck()}
            disabled={pinging}
            className="pixel-bevel-btn px-2 py-0.5 bg-[#2F3642] text-[#E2E6EC] border border-black font-label text-[9px] shrink-0"
          >
            {pinging ? '...' : t.systemMonitor.checkNow}
          </button>
        </div>
      </div>
    </WidgetContainer>
  );
};
