import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from '@cookingenie/toastr';
import { Chef, ChefsService, getFormattedGenieName, SharedService } from '@cookingenie/utility';
import { Subscription } from 'rxjs';

@Component({
  selector: 'cg-chef-list',
  templateUrl: './chef-list.component.html',
  styleUrls: ['./chef-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChefListComponent implements OnDestroy {
  @Input() chefList: Chef[] | null = [];
  @Input() isLoaded = false;
  @Input() newExplorChefUI = false;
  @Input() userId = '';
  public isInIframe = false;
  sub$ = new Subscription();
  constructor(private router: Router, private chefService: ChefsService, private sharedService: SharedService, private toastrService: ToastrService, private cdr: ChangeDetectorRef) {
    this.sub$.add(
      this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res)
    );
  }

  onChefSelection(chef: Chef): void {
    const link = this.router.serializeUrl(this.router.createUrlTree([`/genie/${getFormattedGenieName(chef.genieName)}/${chef.genieId}`]));
    if (!this.isInIframe) {
      window.open(link, '_blank');
    } else {
      this.router.navigate([link]);
    }
  }

  handleChefFavourite(chef: Chef): void {
    const payload = {
      genieId: chef.genieId,
      customerId: this.userId
    }
    if (chef.isFav) {
      this.sub$.add(
        this.chefService.RemoveFavouriteChef(payload).subscribe(res => {
          if (res) {
            this.modifyData(chef, false);
            this.toastrService.success(chef.genieName + ' removed from your favorite list.');
          }
        })
      );
    } else {
      this.sub$.add(
        this.chefService.AddFavouriteChef(payload).subscribe(res => {
          if (res) {
            this.modifyData(chef, true);
            this.toastrService.success(chef.genieName + ' added to your favorite list.');
          }
        })
      );
    }
  }

  modifyData(chef: Chef, flag: boolean) {
    if (this.chefList) {
      const chefs = [...this.chefList];
      const updatedData = chefs.map(item => {
        if (item.genieId === chef.genieId) {
          return { ...item, isFav: flag };
        }
        return item;
      });
      this.chefList = [...updatedData];
      this.cdr.detectChanges();
    }
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
