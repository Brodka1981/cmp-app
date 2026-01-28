import {TemplateWizardModule} from '@/apps/cmp-provisioning/src/app/components/template-wizard/template-wizard.module';
import {WidgetLayoutEnum} from '@/apps/cmp-provisioning/src/app/core/enums/widget-layout.enum';
import {Typology} from '@/apps/cmp-provisioning/src/app/core/models/Typology.model';
import {DeploymentService} from '@/apps/cmp-provisioning/src/app/core/services/deployment-service/deployment.service';
import {ProvisioningNavigationService} from '@/apps/cmp-provisioning/src/app/core/services/provisioning-navigation/provisioning-navigation.service';
import {
  ButtonsCardClass,
  CardClass,
  HeaderClass,
  NavigateButtonsCard,
  tempTypologies
} from '@/apps/cmp-provisioning/src/app/views/manages/deployment-typologies/model/config-template-typologies.model';
import {Component, OnDestroy, OnInit, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {TranslocoModule, TranslocoService} from '@ngneat/transloco';
import {Subscription} from 'rxjs';
import {
  CmpLegacyService,
  KnowledgeBaseService,
  LanguagesService,
  SharedLibModule
} from 'shared-lib';
import {ManagePageEnum} from '../../../core/enums/provisioning-pages.enum';
import {CatalogueService} from '../../../core/services/catalogue-service/catalogue.service';

@Component({
  selector: 'aru-deployment-typologies',
  templateUrl: './deployment-typologies.component.html',
  styleUrls: ['./deployment-typologies.component.scss'],
  imports: [TranslocoModule, TemplateWizardModule, SharedLibModule]
})
export class DeploymentTypologiesComponent implements OnInit, OnDestroy {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router);
  private translocoService = inject(TranslocoService);
  private navigationService = inject(ProvisioningNavigationService);
  private kbService = inject(KnowledgeBaseService);
  private languagesService = inject(LanguagesService);
  private deploymentService = inject(DeploymentService);
  private cmpLegacyService = inject(CmpLegacyService);
  private catalogueService = inject(CatalogueService);

  categoryId: any;
  typologies: any;
  templateTypologies = tempTypologies;
  languageSubscription!: Subscription;

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({typologies}) => {
      typologies = typologies.filter(
        (obj: Typology) => obj.showInCategory === true && !obj.enableGuard
      );
      this.typologies = typologies;
      this.init(typologies);
    });
  }

  ngOnDestroy(): void {
    this.languageSubscription.unsubscribe();
  }

  init(typologies: Typology[]) {
    this.languageSubscription =
      this.languagesService.currentLangSubject$.subscribe((lang) => {
        if (lang) {
          this.categoryId =
            this.activatedRoute.snapshot.paramMap.get('categoryId') ?? '';
          this.mappingTypologiesByTemplate(typologies);
        }
      });
  }

  mappingTypologiesByTemplate(typlogies: Typology[]) {
    this.templateTypologies.widgets.forEach((obj: any) => {
      switch (obj.layout) {
        case WidgetLayoutEnum.ContainerCard:
          this.mapTypologyCard(obj, typlogies);
          break;
        case WidgetLayoutEnum.SectionHeader:
          this.mapTypologyHeader(obj, typlogies);
          break;
        default:
          break;
      }
    });
  }

  mapTypologyCard(obj: any, typlogies: Typology[]) {
    let cards: CardClass[] = [];
    typlogies.forEach((t: any, i: number) => {
      let c = new CardClass(
        t.id,
        t.title,
        t.description,
        [this.addBodyButtons(i, t)],
        t?.icon ? t.icon : 'desktop',
        [this.addFooterButtons(t)]
      );
      cards.push(c);
    });
    obj.data = cards;
  }

  private addFooterButtons(t: any): ButtonsCardClass {
    return new ButtonsCardClass(
      t.navigate || NavigateButtonsCard.List,
      this.translocoService.translate(
        `PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.BUTTONS.FIRST.${t.id.toUpperCase()}`,
        {},
        this.languagesService.currentLangCode
      ),
      'primary',
      true,
      'outline',
      false,
      '',
      null,
      t.navigate === NavigateButtonsCard.Legacy
        ? {symbol: 'link-external'}
        : {},
      t
    );
  }

  private addBodyButtons(i: number, t: any): any {
    if (t.idReference) {
      return new ButtonsCardClass(
        `kb-ref${i}`,
        `PROVISIONING_FILE.PROVISIONING.LAYOUT.CARD.BUTTONS.MORE_INFO`,
        'primary',
        false,
        'ghost',
        true,
        '',
        t.idReference ? this.kbService.getKBLinkByID(t.idReference) : null,
        {},
        {}
      );
    }
  }

  mapTypologyHeader(obj: any, typlogies: Typology[]) {
    let h = new HeaderClass(
      `PROVISIONING_FILE.PROVISIONING.LAYOUT.CATEGORIES.${typlogies[0]?.category.toUpperCase()}`,
      []
    );
    obj.title = h.title;
    obj.actions = h.actions;
  }

  handleWidgetEvent(event: any) {
    //console.log(event)
  }

  handleWidgetEventLayout(event: any) {
    switch (event.layout) {
      case WidgetLayoutEnum.ContainerCard:
        const {action, obj} = event.output;
        // DA ELIMINARE - Mock per Storage
        if (obj.id === 'blockStorage' && action.id === NavigateButtonsCard.List)
          this.getDeploymentIdByTypology(ManagePageEnum.Detail, obj);
        else if (action.id === NavigateButtonsCard.List)
          this.navigateTo(ManagePageEnum.Typology, obj);
        else if (action.id === NavigateButtonsCard.Legacy)
          this.goToTechnicalPanel(action?.payload?.pathLegacy);
        break;
      case WidgetLayoutEnum.SectionHeader:
        break;
      default:
        break;
    }
  }

  getDeploymentIdByTypology(manage: ManagePageEnum, obj: any) {
    // DA ELIMINARE - Mock per Storage
    this.deploymentService.getStorages().subscribe(
      (res: any) => {
        if (res && res[0]) {
          this.navigateTo(manage, obj, res[0].id || res[0].deploymentId);
          let typologyData = this.catalogueService.getTypologyDetailData(
            obj.id
          );
          if (typologyData) {
            const categoryData = this.catalogueService.getCategoryDetailData(
              typologyData.categoryId
            );

            categoryData.forEach(
              (t) => (t.parentId = res[0].id || res[0].deploymentId)
            );
          }
        } else this.router.navigate(['/not-available']);
      },
      (err: Error) => this.router.navigate(['/not-available'])
    );
  }

  navigateTo(pageEnum: string, typology: Typology, deploymentId?: string) {
    const t = this.typologies.find((obj: any) => obj.id === typology.id);
    this.router.navigate(
      [
        this.navigationService.getDeploymentPagePath(
          pageEnum,
          t.categoryId,
          t.id,
          deploymentId
        )
      ],
      {
        queryParams: {typologies: t.category}
      }
    );
  }

  goToTechnicalPanel(url?: string) {
    this.cmpLegacyService.goToLegacy(url);
  }
}
