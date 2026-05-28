import {
  Component, OnInit, ViewContainerRef, signal, inject
} from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TemplateService } from '../../core/services/template.service';
import { Website } from '../../core/models/website.model';

// Eager imports for all templates
import { LuxuryHotel01Component } from '../../templates/hotels/luxury-hotel-01/luxury-hotel-01.component';
import { OceanResort02Component } from '../../templates/hotels/ocean-resort-02/ocean-resort-02.component';
import { SmilecareDental01Component } from '../../templates/dental/smilecare-dental-01/smilecare-dental-01.component';
import { BrightDental02Component } from '../../templates/dental/bright-dental-02/bright-dental-02.component';
import { EliteAccounting01Component } from '../../templates/ca/elite-accounting-01/elite-accounting-01.component';
import { PrimeTax02Component } from '../../templates/ca/prime-tax-02/prime-tax-02.component';
import { LuxeInteriors01Component } from '../../templates/interior/luxe-interiors-01/luxe-interiors-01.component';
import { UrbanDesign02Component } from '../../templates/interior/urban-design-02/urban-design-02.component';
import { FormaArchitects01Component } from '../../templates/architects/forma-architects-01/forma-architects-01.component';
import { BlueprintStudio02Component } from '../../templates/architects/blueprint-studio-02/blueprint-studio-02.component';
import { GrandEvents01Component } from '../../templates/event-planners/grand-events-01/grand-events-01.component';
import { BloomEvents02Component } from '../../templates/event-planners/bloom-events-02/bloom-events-02.component';
import { Woodcraft01Component } from '../../templates/furniture/woodcraft-01/woodcraft-01.component';
import { ModernNest02Component } from '../../templates/furniture/modern-nest-02/modern-nest-02.component';
import { VelvetBoutique01Component } from '../../templates/boutique/velvet-boutique-01/velvet-boutique-01.component';
import { ChicStudio02Component } from '../../templates/boutique/chic-studio-02/chic-studio-02.component';
import { SpeedZoneMotors01Component } from '../../templates/dealers/speedzone-motors-01/speedzone-motors-01.component';
import { MotoHub02Component } from '../../templates/dealers/moto-hub-02/moto-hub-02.component';
import { TechPulse01Component } from '../../templates/electronics/techpulse-01/techpulse-01.component';
import { NeonGadgets02Component } from '../../templates/electronics/neon-gadgets-02/neon-gadgets-02.component';
import { BrightMindsSchool01Component } from '../../templates/schools/brightminds-school-01/brightminds-school-01.component';
import { SunshineDaycare02Component } from '../../templates/schools/sunshine-daycare-02/sunshine-daycare-02.component';
import { GuardianSecurity01Component } from '../../templates/security/guardian-security-01/guardian-security-01.component';
import { ShieldForce02Component } from '../../templates/security/shieldforce-02/shieldforce-02.component';
import { SwiftMove01Component } from '../../templates/packers/swiftmove-01/swiftmove-01.component';
import { SafeShift02Component } from '../../templates/packers/safeshift-02/safeshift-02.component';
import { FixItPro01Component } from '../../templates/home-services/fixitpro-01/fixitpro-01.component';
import { HomeCare02Component } from '../../templates/home-services/homecare-plus-02/homecare-plus-02.component';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TEMPLATE_MAP: Record<string, any> = {
  'luxury-hotel-01': LuxuryHotel01Component,
  'ocean-resort-02': OceanResort02Component,
  'smilecare-dental-01': SmilecareDental01Component,
  'bright-dental-02': BrightDental02Component,
  'elite-accounting-01': EliteAccounting01Component,
  'prime-tax-02': PrimeTax02Component,
  'luxe-interiors-01': LuxeInteriors01Component,
  'urban-design-02': UrbanDesign02Component,
  'forma-architects-01': FormaArchitects01Component,
  'blueprint-studio-02': BlueprintStudio02Component,
  'grand-events-01': GrandEvents01Component,
  'bloom-events-02': BloomEvents02Component,
  'woodcraft-01': Woodcraft01Component,
  'modern-nest-02': ModernNest02Component,
  'velvet-boutique-01': VelvetBoutique01Component,
  'chic-studio-02': ChicStudio02Component,
  'speedzone-motors-01': SpeedZoneMotors01Component,
  'moto-hub-02': MotoHub02Component,
  'techpulse-01': TechPulse01Component,
  'neon-gadgets-02': NeonGadgets02Component,
  'brightminds-school-01': BrightMindsSchool01Component,
  'sunshine-daycare-02': SunshineDaycare02Component,
  'guardian-security-01': GuardianSecurity01Component,
  'shieldforce-02': ShieldForce02Component,
  'swiftmove-01': SwiftMove01Component,
  'safeshift-02': SafeShift02Component,
  'fixitpro-01': FixItPro01Component,
  'homecare-plus-02': HomeCare02Component,
};

@Component({
  selector: 'app-template-viewer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './template-viewer.component.html',
  styleUrl: './template-viewer.component.scss'
})
export class TemplateViewerComponent implements OnInit {
  website = signal<Website | undefined>(undefined);
  notFound = signal(false);
  private vcr = inject(ViewContainerRef);

  constructor(private route: ActivatedRoute, private templateService: TemplateService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') ?? '';
      this.templateService.getBySlug(slug).subscribe(site => {
        if (!site) { this.notFound.set(true); return; }
        this.website.set(site);
        const comp = TEMPLATE_MAP[slug];
        if (comp) {
          this.vcr.clear();
          this.vcr.createComponent(comp);
        }
      });
    });
  }
}
