// breadcrumb.model.ts

export interface BreadcrumbItem {
  label: string | undefined;
  url: string;
  queryParams?: any;
  active: boolean;
}
