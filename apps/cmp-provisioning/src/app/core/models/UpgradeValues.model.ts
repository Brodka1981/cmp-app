export class UpgradeValues {
  currentValue: string | boolean | number | null = null;
  newValue: string | boolean | number | null = null;
  scheduledUpgrade: boolean = false;
  scheduledUpdateDate: string | null = null;
}
