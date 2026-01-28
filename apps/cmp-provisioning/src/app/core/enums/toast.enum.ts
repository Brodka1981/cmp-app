export enum ToastLevelEnum {
  Info = 'info',
  Danger = 'danger',
  Success = 'success',
  Warn = 'warning'
}

export enum NotificationReasonEnum {
  CreateVPS = 'CreatedComputeInstance',
  CreateK8S = 'CreatedKubeconfigSecret',
  DeleteVPS = 'DeletedComputeInstance',
  Deletek8S = 'DeletedKubeconfigSecret'
}
