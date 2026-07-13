export type Severity = 'Critical' | 'High' | 'Medium' | 'Low';

export type Protocol = 'TCP' | 'UDP' | 'ICMP' | 'HTTP' | 'HTTPS';

export type HostStatus = 'online' | 'offline';

export interface AlertEvent {
  id: string;
  timestamp: number;
  severity: Severity;
  sourceIp: string;
  attackType: string;
}

export interface HostStatusEvent {
  id: string;
  name: string;
  status: HostStatus;
}

export interface MetricTickEvent {
  timestamp: number;
  protocol: Protocol;
  port: number;
  count: number;
}

export interface AlertsSnapshot {
  alerts: AlertEvent[];
}

export interface HostsSnapshot {
  hosts: HostStatusEvent[];
}
