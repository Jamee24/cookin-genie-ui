/* eslint-disable @typescript-eslint/no-explicit-any */
import { Directive, Input, ViewContainerRef, TemplateRef, SimpleChanges, OnChanges } from "@angular/core";

@Directive({
  selector: "[cgForNth][cgForNthOf]",
  standalone: true,
})
export class ForNthDirective implements OnChanges {

  @Input() public list!: any[];
  @Input() public n: string | number = 1;

  constructor(
    private view: ViewContainerRef,
    private template: TemplateRef<any>
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      (changes['list'] && changes['list'].currentValue) ||
      (changes['n'] && changes['n'].currentValue)
    ) {
      // remove all views
      this.view.clear();

      const indexList = [...Array(this.list.length).keys()];
      indexList.forEach(index => {
        if (index % Number(this.n) == 0) {
          // create a new view for each element
          this.view.createEmbeddedView(this.template, {
            // default value that will be used if an attribute is not assigned one
            $implicit: this.list[index],
            index
          });
        }
      });
    }
  }
}
