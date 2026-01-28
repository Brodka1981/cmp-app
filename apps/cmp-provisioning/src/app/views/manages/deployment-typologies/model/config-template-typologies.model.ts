export const tempTypologies = {
  id: '234',
  widgets: [
    {
      layout: 'header',
      title: '',
      actions: []
    },
    {
      layout: 'containerCard',
      data: []
    }
  ]
};

export class CardClass {
  id: string = '';
  title: string = '';
  bodyCustom: {} | null = null;
  icon: string = '';
  footerButtons: ButtonsCardClass[] = [];
  constructor(
    id: string,
    title: string,
    description: string,
    bodyButtons: ButtonsCardClass[],
    icon: string,
    footerButtons: ButtonsCardClass[]
  ) {
    this.id = id;
    this.title = title;
    this.bodyCustom = {
      description: description,
      bodyButtons: bodyButtons
    };
    this.icon = icon;
    this.footerButtons = footerButtons;
  }
}

export class ButtonsCardClass {
  id = '';
  text = '';
  skin = 'primary';
  hasBackground = true;
  kind = 'outline';
  isLink = false;
  href: string | null = '';
  openPath = '';
  contentEnd: any;
  payload: any;
  constructor(
    id: string,
    text: string,
    skin: string,
    hasBackground: boolean,
    kind: string,
    isLink: boolean,
    openPath: string,
    href: string | null,
    contentEnd: any,
    payload: any
  ) {
    this.id = id;
    this.text = text;
    this.skin = skin;
    this.hasBackground = hasBackground;
    this.kind = kind;
    this.isLink = isLink;
    this.openPath = openPath;
    this.href = href;
    this.contentEnd = contentEnd;
    this.payload = payload;
  }
}

export class HeaderClass {
  title: string = '';
  actions: any[] = [];
  constructor(id: string, actions: any[]) {
    this.title = id;
    this.actions = actions;
  }
}

export enum NavigateButtonsCard {
  Detail = 'Detail',
  List = 'List',
  Legacy = 'Legacy',
  Path = 'Path'
}
