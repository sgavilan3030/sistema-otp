export interface PjsipExtension {
  id: string;
  extension: string;
  name: string;
  secret: string;
  context: string;
  codecs: string[];
  maxContacts: number;
  transport: 'transport-udp' | 'transport-tcp' | 'transport-tls' | 'transport-wss';
  port?: number;
  status: 'registered' | 'unregistered' | 'in-use' | 'ringing';
  callerId: string;
  callerIdNum?: string;
  callerIdName?: string;
  ipAddress?: string;
  lastSeen?: string;
  recordCalls?: boolean; // Grabar llamadas de esta extensión con MixMonitor
  isSpyOnly?: boolean;   // Extensión exclusiva de escucha / supervisión (excluida de Ring-All)
}

export interface CarrierTrunk {
  id: string;
  name: string;
  authType: 'registration' | 'ip_auth';
  enabled?: boolean;
  host: string;
  port: number;
  username?: string;
  secret?: string;
  inboundContext: string;
  outboundCallerId: string;
  outboundCallerName?: string;
  codecs: string[];
  qualifyFreq: number;
  status: 'reachable' | 'unreachable' | 'lagged' | 'disabled';
  latencyMs?: number;
  fromuser?: string;
  sendrpid?: 'yes' | 'no';
  trustrpid?: 'yes' | 'no';
  send_pai?: 'yes' | 'no';
  insecure?: string; // e.g. 'port,invite'
  dialplanPattern?: string; // e.g. '_1XXXXXXXXXX'
  dialFlags?: string; // e.g. 'Tor'
  pjsipType?: 'endpoint';
  identify_by?: 'ip' | 'username,ip' | 'username';
  auth?: 'none' | 'userpass';
  techPrefix?: string;
}

export interface Press1Config {
  enabled: boolean;
  extension: string;
  welcomeAudioText: string;
  welcomeAudioId?: string;
  timeoutSeconds: number;
  maxRetries: number;
  answerDelaySeconds?: number; // Pausa natural al contestar (ej. 1 seg) antes de que empiece a hablar el IVR
  transferDelaySeconds?: number; // Pausa natural de cortesía (ej. 2 seg) tras presionar 1 antes de locución
  digit1Action: 'transfer_extension' | 'ringall' | 'queue' | 'webhook';
  digit1Target: string; // e.g., "1001" or "support_queue"
  returnToOriginatingAgent: boolean; // Si es true, retorna la llamada a la extensión del agente que originó la marcación
  invalidPromptText: string;
  invalidAudioId?: string;
  fallbackAction: 'hangup' | 'voicemail';
  isLocked?: boolean; // Bloqueo manual: previene que la sincronización automática sobrescriba este guión
}

export interface OtpCaptureConfig {
  enabled: boolean;
  extension: string;
  digitLength: 4 | 6 | 8;
  welcomePromptText: string;
  welcomeAudioId?: string;
  repeatPromptOnTimeout: boolean;
  timeoutSeconds: number;
  answerDelaySeconds?: number; // Pausa natural al contestar (ej. 1 seg) antes de reproducir el audio OTP
  maxAttempts: number;
  webhookUrl: string;
  webhookAuthHeader: string;
  successPromptText: string;
  successAudioId?: string;
  failurePromptText: string;
  failureAudioId?: string;
  successAction: 'hangup' | 'transfer';
  successTarget?: string;
  stasisAppName: string;
  enableAgentRealtimeScreen: boolean; // Mostrar dígitos en pantalla del agente en tiempo real conforme el cliente digita
  maskDigitsOnAgentScreen: boolean; // Ofuscar o mostrar números visibles en la pantalla del agente
  validationMode: 'agent_manual' | 'automatic_webhook'; // 'agent_manual': El agente valida y decide en pantalla si es válido o inválido mientras el cliente espera
  validatingWaitPromptText: string; // "Un momento por favor, estamos validando su información..." reproducido en bucle al cliente
  validatingWaitAudioId?: string;
  isLocked?: boolean; // Bloqueo manual: previene que la sincronización automática sobrescriba este guión
}

export interface DynamicOtpExtension {
  id: string;
  extension: string; // e.g. "4001", "4002", etc. (>= 4001)
  name: string; // e.g. "Captura SMS / Clave Dinámica"
  purpose?: string;
  badge?: string;
  colorName?: string;
  promptAudio?: string; // e.g. "custom/solicitar_codigo_otp"
  waitAudio?: string;   // e.g. "custom/un_momento_validando_informacion"
  successAudio?: string;// e.g. "custom/operacion_bloqueada_exito"
  failureAudio?: string;// e.g. "custom/token_invalido_reintente"
  targetAgent?: string; // "return_transferer" or specific extension e.g. "1001"
  isLocked?: boolean;
  enabled?: boolean;
  createdAt?: string;
}

export interface ManualLockConfig {
  ivr_entity?: boolean;
  [key: string]: boolean | undefined;
}

export type AudioRole =
  | 'press1_welcome'
  | 'agent_transfer'
  | 'press1_invalid'
  | 'otp_welcome'
  | 'otp_verify_wait'
  | 'otp_wait'
  | 'otp_success'
  | 'otp_failure'
  | 'hold_music'
  | `${'welcome' | 'wait' | 'success' | 'failure' | 'prompt'}_${string}`
  | string;

export interface ActiveAudioAssignments {
  press1_welcome: string;
  agent_transfer: string;
  press1_invalid: string;
  otp_welcome: string;
  otp_verify_wait?: string;
  otp_wait: string;
  otp_success: string;
  otp_failure: string;
  hold_music?: string;
  [key: string]: string | undefined;
}

export interface OtpExtensionAudioConfig {
  extension: string;
  shortExtension?: string;
  name: string;
  description: string;
  badge: string;
  colorTheme: 'purple' | 'cyan' | 'amber' | 'emerald' | 'pink' | 'blue';
  promptAudio: string;
  waitAudio: string;
  successAudio: string;
  failureAudio: string;
  isLocked?: boolean;
}

export interface AudioPrompt {
  id: string;
  name: string;
  category:
    | 'press1_welcome'
    | 'press1_invalid'
    | 'agent_transfer'
    | 'otp_welcome'
    | 'otp_verify_wait'
    | 'otp_wait'
    | 'otp_success'
    | 'otp_failure'
    | 'hold_music'
    | 'custom'
    | string;
  fileName: string;
  fileSize: string;
  durationSec: number;
  format: string;
  sampleRate: string;
  dataUrl: string;
  asteriskPath: string; // e.g. "custom/bienvenida_corporativa"
  createdAt: string;
  tenantId?: string; // ID del Call Center / Tenant propietario (si es undefined, es global / sistema)
}

export interface UserPermissions {
  canManageExtensions: boolean;
  canManageCarriers: boolean;
  canManageIVR: boolean;
  canUploadAudio: boolean;
  canSyncAsterisk: boolean;
  canUseSoftphone: boolean;
  canManageUsers: boolean;
  canExportConfigs?: boolean;
  canSpy?: boolean;
  canUseMassCalls?: boolean;
}

export interface CapturedOtpRecord {
  id: string;
  number: string;
  otp: string;
  timestamp: string;
  channel?: string;
  service?: string;
  status?: 'valid' | 'invalid' | 'pending';
  agent?: string;
  tenantId?: string; // ID del Call Center / Tenant propietario para aislamiento de base de datos
  userId?: string; // ID del usuario propietario de la llamada
}

export interface ProductionTarget {
  id: string;
  phoneNumber: string;
  victimName?: string;
  serviceType: 'bank' | 'card' | 'whatsapp' | 'google' | 'amazon' | 'custom';
  status: 'idle' | 'dialing' | 'ringing' | 'in_ivr' | 'otp_captured' | 'pressed_1' | 'transferred' | 'failed' | 'completed';
  capturedOtp?: string;
  durationSeconds?: number;
  callTimestamp?: string;
  agentExtension?: string;
  notes?: string;
}

export interface MembershipHistoryEntry {
  id: string;
  action: 'initial_month' | 'demo_1_day' | 'weekly_extension' | 'suspended' | 'reactivated' | 'request_approved' | 'plan_update' | 'reset';
  weeksAdded?: number;
  daysAdded: number;
  previousExpiresAt?: string | null;
  newExpiresAt: string;
  amountPaid?: number;
  licensedAgents?: number;
  paymentMethod?: string;
  reference?: string;
  notes?: string;
  performedBy: string;
  timestamp: string;
}

export interface MembershipInfo {
  status: 'unactivated' | 'active' | 'expired' | 'suspended';
  initialMonthActivated: boolean;
  initialActivatedAt?: string;
  isDemo?: boolean;
  demoUsed?: boolean;
  demoActivatedAt?: string;
  expiresAt?: string;
  lastRenewedAt?: string;
  totalWeeksAdded?: number;
  independent?: boolean;
  planCategory?: 'individual' | 'call_center';
  licensedAgents?: number;
  initialActivationPriceUsd?: number;
  lastPaidAmountUsd?: number;
  totalPaidUsd?: number;
  customMonthPriceUsd?: number;
  customWeeklyPriceUsd?: number;
  history?: MembershipHistoryEntry[];
}

export interface EffectiveMembershipStatus {
  enforceSystem: boolean;
  exempt: boolean;
  isActive: boolean;
  status: 'exempt' | 'unactivated' | 'active' | 'expired' | 'suspended';
  scope: 'global_admin' | 'tenant' | 'user';
  targetId: string;
  targetName: string;
  initialMonthActivated: boolean;
  initialActivatedAt?: string;
  isDemo?: boolean;
  demoUsed?: boolean;
  expiresAt?: string;
  remainingMs: number;
  remainingDays: number;
  remainingHours: number;
  totalWeeksAdded: number;
  canActivateWeeks: boolean;
  mustActivateInitialMonth: boolean;
  planCategory?: 'individual' | 'call_center';
  licensedAgents?: number;
  activeAgentsCount?: number;
  initialActivationPriceUsd?: number;
  lastPaidAmountUsd?: number;
  totalPaidUsd?: number;
  customMonthPriceUsd?: number;
  customWeeklyPriceUsd?: number;
  history: MembershipHistoryEntry[];
}

export interface MembershipSettings {
  enforceMembershipSystem: boolean;
  initialMonthDays: number;
  demoDays?: number;
  weekDays: number;
  initialMonthPriceUsd: number;
  weeklyPriceUsd: number;
  callCenterBasePriceUsd?: number;
  callCenterPerAgentMonthPriceUsd?: number;
  callCenterPerAgentWeekPriceUsd?: number;
  defaultCallCenterAgents?: number;
  allowSelfRenewalFromBalance: boolean;
}

export interface MembershipRenewalRequest {
  id: string;
  targetType: 'user' | 'tenant';
  targetId: string;
  targetName: string;
  requestedByUserId: string;
  requestedByUsername: string;
  planType: 'initial_month' | 'weekly_extension';
  weeksCount: number;
  daysCount: number;
  licensedAgents?: number;
  estimatedPriceUsd: number;
  approvedAmountUsd?: number;
  paymentMethod: string;
  reference: string;
  notes?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
  rejectionReason?: string;
}

export interface SystemUser {
  id: string;
  name: string;
  username?: string;
  email: string;
  password?: string;
  role: 'admin' | 'supervisor' | 'agent' | 'reseller_client' | 'custom';
  assignedExtensions: string[]; // extensions >= 1001
  permissions: UserPermissions;
  status: 'active' | 'inactive';
  avatarColor: string;
  createdAt: string;
  lastLogin?: string;
  // Campos de Reventa de Minutos y Softphone Manual MicroSIP
  accountType?: 'agent' | 'reseller_client';
  balance?: number; // Saldo en $ USD
  allocatedMinutes?: number; // Minutos disponibles
  usedMinutes?: number; // Minutos consumidos
  costPerMinute?: number; // Tarifa por minuto ($ USD)
  cutoffOnZero?: boolean; // Corte automático en saldo 0
  carrierId?: string; // Troncal asignada para llamadas salientes
  assignedCarrierId?: string; // Alias de troncal asignada para llamadas salientes
  tenantId?: string; // ID del Grupo de Call Center al que pertenece
  assignedExtension?: string; // Extensión predeterminada asignada para llamadas 1-clic
  assignedEntityIds?: string[]; // Guiones / Entidades a Simular permitidos específicamente para este usuario
  assignedCallFlowMode?: CallFlowMode; // Plan de marcación principal asignado por el Administrador
  allowedCallFlowModes?: CallFlowMode[]; // Planes de marcación permitidos por el Administrador
  telegramChatId?: string; // Chat ID de Telegram del usuario para recibir y aprobar OTPs
  telegramEnabled?: boolean; // Si recibe alertas OTP en su Telegram
  telegramNotifyPress1?: boolean; // Si recibe también alerta cuando el cliente presiona 1
  membership?: MembershipInfo;
  effectiveMembership?: EffectiveMembershipStatus;
}

export interface AstDbEntry {
  id: string;
  family: string;
  key: string;
  value: string;
  updatedAt: string;
  description?: string;
}

export interface SqliteCdrRecord {
  id: string;
  calldate: string;
  src: string;
  dst: string;
  originatingAgent?: string;
  duration: number;
  billsec: number;
  disposition: 'ANSWERED' | 'NO ANSWER' | 'BUSY' | 'FAILED';
  otpCode?: string;
  otpStatus?: 'VERIFIED' | 'FAILED' | 'SKIPPED';
  uniqueid: string;
}

export interface AsteriskConnectionSettings {
  amiHost: string;
  amiPort: number;
  amiUser: string;
  amiSecret: string;
  ariHost: string;
  ariPort: number;
  ariUser: string;
  ariSecret: string;
  ariAppName: string;
  sqliteEnabled: boolean;
  sqliteAstDbPath: string; // e.g. /var/lib/asterisk/astdb.sqlite3
  sqliteRealtimeDbPath: string; // e.g. /var/lib/asterisk/realtime.sqlite3
  sqliteCdrDbPath: string; // e.g. /var/log/asterisk/master.db
  syncStrategy: 'hybrid' | 'ami_reload' | 'ari_stasis' | 'realtime_db';
  autoSyncOnChange: boolean;
  status: 'connected' | 'disconnected' | 'connecting' | 'error';
}

export interface SyncLogEntry {
  id: string;
  timestamp: string;
  type: 'AMI' | 'ARI' | 'PJSIP' | 'SQLITE' | 'SYSTEM' | 'ERROR' | 'CLI';
  message: string;
  payload?: string;
  status: 'success' | 'pending' | 'failed';
}

export interface CallSimulationLog {
  id: string;
  timestamp: string;
  speaker: 'system' | 'user';
  text: string;
  dtmf?: string;
}

export interface HoldMusicPreset {
  id: string;
  name: string;
  path: string;
  description: string;
  category?: string;
}

export type CallFlowMode = 'otp' | 'press1' | 'hybrid' | 'cancel_code' | 'otp_press1' | 'otp_auto';

export interface CampaignEntity {
  id: string;
  name: string;
  subtitle: string;
  icon: 'building' | 'card' | 'message' | 'lock' | 'shopping' | 'sliders';
  color: string;
  defaultCallerName?: string;
  defaultCallerNum?: string;
  introAudioPath: string;    // Saludo / Alerta
  promptAudioPath: string;   // Solicitud OTP / Código de Cancelación
  agentAudioPath: string;    // Transferencia a Asesor (Opción 1 - "Un momento por favor...")
  cancelCodeAudioPath?: string; // Audio al marcar 1: "Un momento por favor, le estamos enviando un código de cancelación"
  otpVerifyWaitAudioPath?: string; // Audio al marcar 1 (IVR Captura OTP): "Un momento por favor, le estamos enviando su código de verificación"
  successAudioPath: string;  // Validación Exitosa
  waitAudioPath?: string;    // Validación en curso ("Un momento, estamos validando su información")
  failureAudioPath?: string; // Código inválido / reintento ("El código ingresado es inválido, reintente")
  holdMusicAudioPath?: string; // Música de Hold / Espera personalizada por guión
  isLocked?: boolean;        // Bloqueo manual: previene sobreescritura por sincronización automática
  isActive?: boolean;        // Si es false, está inactivo/deshabilitado y no se muestra para asignar a Call Centers ni Usuarios
  flowScope?: 'all' | 'otp_press1'; // 'otp_press1' = guión independiente exclusivo para Press-1 + OTP Automático
  campaignId?: string;       // Campaña vinculada por defecto
  campaignName?: string;     // Nombre de la campaña vinculada
}

export interface CampaignLead {
  id: string;
  number: string;
  name?: string;
  status: 'pending' | 'called' | 'connected' | 'otp_captured' | 'failed';
  notes?: string;
}

export interface DialingCampaign {
  id: string;
  name: string;
  description: string;
  entityId: string;          // ID del Guión / Entidad asociada (ej: 'bank', 'card', etc.)
  callerIdNum?: string;
  callerIdName?: string;
  status: 'active' | 'paused' | 'completed';
  leads: CampaignLead[];
  assignedAgents?: string[]; // Extensiones asignadas (o vacio para todas)
  createdAt: string;
}

export interface LiveCall {
  id: string;
  number: string;
  clientName?: string;
  agent: string;             // Extensión ej: "1001"
  agentName?: string;        // Nombre ej: "Juan Pérez"
  agentAvatar?: string;
  status: 'dialing' | 'ringing' | 'in_ivr' | 'talking' | 'on_hold' | 'pressed_1' | 'transferred' | 'otp_valid' | 'otp_invalid' | 'machine' | 'machine_detected' | 'retrying' | 'ended';
  statusText?: string;
  startTime: number;
  answeredAt?: number;
  duration: number;          // Segundos transcurridos en vivo
  entityId?: string;
  entityName?: string;
  holdMusic?: string;
  holdMusicName?: string;
  channel?: string;
  bridgedChannel?: string;
  trunk?: string;
  digit?: string;
  isOnHold?: boolean;
  holdStartedAt?: number;
  callerId?: string;
  notes?: string;
  mode?: string;
  tenantId?: string;
  capturedOtp?: string;
  otpStatus?: 'pending' | 'valid' | 'invalid';
  otpRecordId?: string;
  otpService?: string;
  otpTimestamp?: string;
}

export interface ResellerClient {
  id: string;
  name: string;
  company?: string;
  sipUsername: string; // Nombre alfanumérico para registrar en MicroSIP (ej. juan_perez)
  sipPassword: string;
  currency: 'USD' | 'DOP';
  balance: number; // Saldo en $
  allocatedMinutes: number; // Minutos disponibles
  usedMinutes: number; // Minutos consumidos
  costPerMinute: number; // Tarifa base por minuto ($)
  planType: 'prepago' | 'paquete_minutos' | 'postpago';
  status: 'active' | 'suspended' | 'low_balance';
  creditLimit: number; // Margen negativo permitido (0 = corte estricto)
  cutoffOnZero: boolean;
  contactPhone?: string;
  contactEmail?: string;
  notes?: string;
  createdAt: string;
  lastRechargeDate?: string;
  totalRecharges: number;
  assignedCarrierId?: string;
}

export interface MinutePackage {
  id: string;
  name: string;
  minutes: number;
  price: number;
  currency: 'USD' | 'DOP';
  description: string;
  destination: string;
  popular?: boolean;
}

export interface RechargeRecord {
  id: string;
  clientId: string;
  clientName: string;
  sipUsername: string;
  amount: number;
  currency: 'USD' | 'DOP';
  minutesAdded: number;
  paymentMethod: 'zelle' | 'cash' | 'usdt_crypto' | 'bank_transfer' | 'credit_card' | 'voucher';
  reference: string;
  timestamp: string;
  notes?: string;
  invoiceNumber: string;
}

export interface ResellerRate {
  id: string;
  prefix: string;
  destination: string;
  wholesaleCost: number; // Costo Carrier ($/min)
  retailPrice: number;   // Precio de reventa al cliente ($/min)
  marginPercent: number; // Margen %
  billingIncrement: number; // Segundos (ej. 60 o 6)
  status: 'active' | 'inactive';
}

export interface ResellerCdr {
  id: string;
  clientId: string;
  clientName: string;
  sipUsername: string;
  destinationNumber: string;
  durationSec: number;
  billableMinutes: number;
  costDeducted: number;
  rateApplied: number;
  timestamp: string;
  carrierUsed: string;
  disposition: 'ANSWERED' | 'NO ANSWER' | 'BUSY' | 'FAILED';
}

export type ManualDialerDisposition =
  | 'pending'
  | 'answered' // Contestada / Interesado
  | 'sale' // Venta Cerrada / Exitosa
  | 'no_answer' // No Contesta
  | 'busy' // Ocupado
  | 'voicemail' // Buzón de Voz
  | 'invalid_number' // Número Inválido / No Existe
  | 'callback'; // Volver a Llamar

export interface ManualDialerLead {
  id: string;
  number: string;
  name: string;
  company?: string;
  notes?: string;
  status: ManualDialerDisposition;
  lastCalledAt?: string;
  lastCalledBy?: string;
  lastOperatorName?: string;
  lastDurationSec?: number;
  attemptsCount: number;
  lastActionNotes?: string;
}

export interface ManualDialerAuditLog {
  id: string;
  timestamp: string;
  operatorId: string;
  operatorName: string;
  operatorRole: string;
  leadId: string;
  clientName: string;
  clientNumber: string;
  extensionUsed: string;
  durationSeconds: number;
  disposition: ManualDialerDisposition;
  dispositionLabel: string;
  actionNotes?: string;
  carrierUsed?: string;
  uniqueid?: string;
  audioUsed?: string;
  callMode?: string;
}

export interface CallCenterTenant {
  id: string;
  name: string;
  code: string; // e.g. "ALPHA", "BPO-MADRID"
  extensionStart: number; // e.g. 1001
  extensionEnd: number;   // e.g. 1030
  maxConcurrentCalls: number;
  carrierId?: string; // Carrier trunk assigned
  outboundCallerId: string; // e.g. "+18005550199"
  outboundCallerName?: string;
  minuteBalance: number; // Available minutes
  usedMinutes: number;   // Consumed minutes
  dollarBalance: number; // Current credit $ USD
  ratePerMinute: number; // $ USD per minute resale rate
  status: 'active' | 'suspended' | 'low_balance';
  cutoffOnZero: boolean;
  notes?: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  createdAt: string;
  lastRechargeDate?: string;
  dialplanContext: string; // e.g. "tenant_alpha"
  magnusBillingUrl?: string; // URL del portal MagnusBilling para consultar minutos
  magnusSipAccount?: string; // Nombre de cuenta SIP en MagnusBilling (ej. cc_mario)
  assignedEntityIds?: string[]; // Guiones / Entidades a Simular permitidos para este Call Center
  assignedCallFlowMode?: CallFlowMode; // Plan de marcación principal asignado por el Administrador
  allowedCallFlowModes?: CallFlowMode[]; // Planes de marcación permitidos por el Administrador
  allowMassCalls?: boolean; // Acceso al Centro de Llamadas Masivas otorgado exclusivamente por el Administrador
  licensedAgents?: number; // Cantidad de agentes contratados en el Plan Call Center
  membership?: MembershipInfo;
  effectiveMembership?: EffectiveMembershipStatus;
}

export interface TenantRechargeHistory {
  id: string;
  tenantId: string;
  tenantName: string;
  amountDollars: number;
  minutesAdded: number;
  paymentMethod: 'zelle' | 'cash' | 'usdt_crypto' | 'bank_transfer' | 'credit_card';
  reference: string;
  timestamp: string;
  notes?: string;
}


