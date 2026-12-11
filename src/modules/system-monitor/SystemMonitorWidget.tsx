import React, { useEffect, useState } from 'react';
import {
  Activity,
  BatteryCharging,
  Cpu,
  HardDrive,
  MemoryStick,
  Server,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type { WidgetConfig } from '@/types';
import { useBoardStore } from '@/stores/useBoardStore';
import { useTranslation } from '@/hooks/useTranslation';
import { WidgetContainer } from '@/components/widgets/WidgetContainer';

interface BatteryStateInfo {
  supported: boolean;
  levelPct?: number;
  charging?: boolean;
}

export const SystemMonitorWidget: React.FC<{ widget: WidgetConfig }> = ({ widget }) => {
  const { t } = useTranslation();
  const companionUrl = useBoardStore((s) => s.settings.integrations.companionUrl);

  const [online, setOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [storageText, setStorageText] = useState<string>('...');
  const [battery, setBattery] = useState<BatteryStateInfo>({ supported: false });

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    if (navigator.storage?.estimate) {
      void navigator.storage.estimate().then((est) => {
        const usedMb = ((est.usage ?? 0) / (1024 * 1024)).toFixed(1);
        const quotaGb = ((est.quota ?? 0) / (1024 * 1024 * 1024)).toFixed(1);
        setStorageText(`${usedMb} MB / ${quotaGb} GB`);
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

  const navExtras = navigator as Navigator & { deviceMemory?: number };
  const cpuCores = navigator.hardwareConcurrency ?? 'N/A';
  const deviceMemory = navExtras.deviceMemory ? `~${navExtras.deviceMemory} GB` : 'WebView2 / Browser';

  return (
    <WidgetContainer
      widget={widget}
      title={t.systemMonitor.title}
      headerBgClass="bg-[var(--cdb-blue)]"
      tapeTone="blue"
      icon={<Activity className="w-4 h-4 text-[var(--cdb-brown-dark)]" />}
    >
      <div className="flex-1 min-h-0 overflow-y-auto cute-scroll p-3 grid grid-cols-1 gap-2 text-xs">
        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
          <span className="flex items-center gap-2 font-bold">
            {online ? (
              <Wifi className="w-4 h-4 text-emerald-600" />
            ) : (
              <WifiOff className="w-4 h-4 text-rose-600" />
            )}
            Network
          </span>
          <span className="font-extrabold">
            {online ? t.systemMonitor.networkOnline : t.systemMonitor.networkOffline}
          </span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
          <span className="flex items-center gap-2 font-bold">
            <Cpu className="w-4 h-4" />
            {t.systemMonitor.cpuCores}
          </span>
          <span className="font-extrabold">{cpuCores}</span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
          <span className="flex items-center gap-2 font-bold">
            <MemoryStick className="w-4 h-4" />
            {t.systemMonitor.deviceMemory}
          </span>
          <span className="font-extrabold">{deviceMemory}</span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
          <span className="flex items-center gap-2 font-bold">
            <HardDrive className="w-4 h-4" />
            {t.systemMonitor.browserStorage}
          </span>
          <span className="font-extrabold">{storageText}</span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-cream)] border border-[var(--cdb-border)]">
          <span className="flex items-center gap-2 font-bold">
            <BatteryCharging className="w-4 h-4" />
            {t.systemMonitor.battery}
          </span>
          <span className="font-extrabold">
            {battery.supported
              ? `${battery.levelPct}%${battery.charging ? ' ⚡' : ''}`
              : t.systemMonitor.batteryUnavailable}
          </span>
        </div>

        <div className="flex items-center justify-between px-3 py-2 rounded-2xl bg-[var(--cdb-yellow)]/55 border border-[var(--cdb-border)] text-[11px]">
          <span className="flex items-center gap-1.5 font-bold">
            <Server className="w-3.5 h-3.5" />
            {t.systemMonitor.companionStatus}
          </span>
          <span className="font-bold opacity-80 truncate max-w-[140px]" title={companionUrl}>
            {t.systemMonitor.companionDisconnected}
          </span>
        </div>
      </div>
    </WidgetContainer>
  );
};
