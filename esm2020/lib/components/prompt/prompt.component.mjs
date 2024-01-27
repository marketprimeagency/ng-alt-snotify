import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "../../pipes/truncate.pipe";
/**
 * Prompt component. Part of PROMPT type
 */
export class PromptComponent {
    constructor() {
        /**
         * Is PROMPT focused
         */
        this.isPromptFocused = false;
    }
    handleInput($event) {
        this.toast.value = $event.target.value;
        this.toast.eventEmitter.next('input');
    }
}
PromptComponent.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "13.2.7", ngImport: i0, type: PromptComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
PromptComponent.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "12.0.0", version: "13.2.7", type: PromptComponent, selector: "ng-snotify-prompt", inputs: { toast: "toast" }, ngImport: i0, template: "<span class=\"snotifyToast__input\" [ngClass]=\"{ 'snotifyToast__input--filled': isPromptFocused }\">\n  <input\n    (input)=\"handleInput($event)\"\n    autofocus\n    class=\"snotifyToast__input__field\"\n    type=\"text\"\n    [id]=\"toast.id\"\n    (focus)=\"isPromptFocused = true\"\n    (blur)=\"isPromptFocused = !!toast.value.length\"\n  />\n  <label class=\"snotifyToast__input__label\" [for]=\"toast.id\">\n    <span class=\"snotifyToast__input__labelContent\">{{ toast.config.placeholder | truncate }}</span>\n  </label>\n</span>\n", directives: [{ type: i1.NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }], pipes: { "truncate": i2.TruncatePipe }, changeDetection: i0.ChangeDetectionStrategy.OnPush, encapsulation: i0.ViewEncapsulation.None });
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "13.2.7", ngImport: i0, type: PromptComponent, decorators: [{
            type: Component,
            args: [{ selector: 'ng-snotify-prompt', changeDetection: ChangeDetectionStrategy.OnPush, encapsulation: ViewEncapsulation.None, template: "<span class=\"snotifyToast__input\" [ngClass]=\"{ 'snotifyToast__input--filled': isPromptFocused }\">\n  <input\n    (input)=\"handleInput($event)\"\n    autofocus\n    class=\"snotifyToast__input__field\"\n    type=\"text\"\n    [id]=\"toast.id\"\n    (focus)=\"isPromptFocused = true\"\n    (blur)=\"isPromptFocused = !!toast.value.length\"\n  />\n  <label class=\"snotifyToast__input__label\" [for]=\"toast.id\">\n    <span class=\"snotifyToast__input__labelContent\">{{ toast.config.placeholder | truncate }}</span>\n  </label>\n</span>\n" }]
        }], propDecorators: { toast: [{
                type: Input
            }] } });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicHJvbXB0LmNvbXBvbmVudC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL25nLWFsdC1zbm90aWZ5L3NyYy9saWIvY29tcG9uZW50cy9wcm9tcHQvcHJvbXB0LmNvbXBvbmVudC50cyIsIi4uLy4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL25nLWFsdC1zbm90aWZ5L3NyYy9saWIvY29tcG9uZW50cy9wcm9tcHQvcHJvbXB0LmNvbXBvbmVudC5odG1sIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSx1QkFBdUIsRUFBRSxTQUFTLEVBQUUsS0FBSyxFQUFFLGlCQUFpQixFQUFFLE1BQU0sZUFBZSxDQUFDOzs7O0FBVTdGOztHQUVHO0FBQ0gsTUFBTSxPQUFPLGVBQWU7SUFWNUI7UUFlRTs7V0FFRztRQUNILG9CQUFlLEdBQUcsS0FBSyxDQUFDO0tBTXpCO0lBSkMsV0FBVyxDQUFDLE1BQWE7UUFDdkIsSUFBSSxDQUFDLEtBQUssQ0FBQyxLQUFLLEdBQUksTUFBTSxDQUFDLE1BQTJCLENBQUMsS0FBSyxDQUFDO1FBQzdELElBQUksQ0FBQyxLQUFLLENBQUMsWUFBWSxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsQ0FBQztJQUN4QyxDQUFDOzs0R0FiVSxlQUFlO2dHQUFmLGVBQWUscUZDYjVCLGdpQkFjQTsyRkREYSxlQUFlO2tCQVYzQixTQUFTOytCQUNFLG1CQUFtQixtQkFFWix1QkFBdUIsQ0FBQyxNQUFNLGlCQUNoQyxpQkFBaUIsQ0FBQyxJQUFJOzhCQVU1QixLQUFLO3NCQUFiLEtBQUsiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneSwgQ29tcG9uZW50LCBJbnB1dCwgVmlld0VuY2Fwc3VsYXRpb24gfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IFNub3RpZnlUb2FzdCB9IGZyb20gJy4uLy4uL21vZGVscy9zbm90aWZ5LXRvYXN0Lm1vZGVsJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnbmctc25vdGlmeS1wcm9tcHQnLFxuICB0ZW1wbGF0ZVVybDogJy4vcHJvbXB0LmNvbXBvbmVudC5odG1sJyxcbiAgY2hhbmdlRGV0ZWN0aW9uOiBDaGFuZ2VEZXRlY3Rpb25TdHJhdGVneS5PblB1c2gsXG4gIGVuY2Fwc3VsYXRpb246IFZpZXdFbmNhcHN1bGF0aW9uLk5vbmVcbn0pXG5cbi8qKlxuICogUHJvbXB0IGNvbXBvbmVudC4gUGFydCBvZiBQUk9NUFQgdHlwZVxuICovXG5leHBvcnQgY2xhc3MgUHJvbXB0Q29tcG9uZW50IHtcbiAgLyoqXG4gICAqIEdldCBQUk9NUFQgcGxhY2Vob2xkZXJcbiAgICovXG4gIEBJbnB1dCgpIHRvYXN0OiBTbm90aWZ5VG9hc3Q7XG4gIC8qKlxuICAgKiBJcyBQUk9NUFQgZm9jdXNlZFxuICAgKi9cbiAgaXNQcm9tcHRGb2N1c2VkID0gZmFsc2U7XG5cbiAgaGFuZGxlSW5wdXQoJGV2ZW50OiBFdmVudCkge1xuICAgIHRoaXMudG9hc3QudmFsdWUgPSAoJGV2ZW50LnRhcmdldCBhcyBIVE1MSW5wdXRFbGVtZW50KS52YWx1ZTtcbiAgICB0aGlzLnRvYXN0LmV2ZW50RW1pdHRlci5uZXh0KCdpbnB1dCcpO1xuICB9XG59XG4iLCI8c3BhbiBjbGFzcz1cInNub3RpZnlUb2FzdF9faW5wdXRcIiBbbmdDbGFzc109XCJ7ICdzbm90aWZ5VG9hc3RfX2lucHV0LS1maWxsZWQnOiBpc1Byb21wdEZvY3VzZWQgfVwiPlxuICA8aW5wdXRcbiAgICAoaW5wdXQpPVwiaGFuZGxlSW5wdXQoJGV2ZW50KVwiXG4gICAgYXV0b2ZvY3VzXG4gICAgY2xhc3M9XCJzbm90aWZ5VG9hc3RfX2lucHV0X19maWVsZFwiXG4gICAgdHlwZT1cInRleHRcIlxuICAgIFtpZF09XCJ0b2FzdC5pZFwiXG4gICAgKGZvY3VzKT1cImlzUHJvbXB0Rm9jdXNlZCA9IHRydWVcIlxuICAgIChibHVyKT1cImlzUHJvbXB0Rm9jdXNlZCA9ICEhdG9hc3QudmFsdWUubGVuZ3RoXCJcbiAgLz5cbiAgPGxhYmVsIGNsYXNzPVwic25vdGlmeVRvYXN0X19pbnB1dF9fbGFiZWxcIiBbZm9yXT1cInRvYXN0LmlkXCI+XG4gICAgPHNwYW4gY2xhc3M9XCJzbm90aWZ5VG9hc3RfX2lucHV0X19sYWJlbENvbnRlbnRcIj57eyB0b2FzdC5jb25maWcucGxhY2Vob2xkZXIgfCB0cnVuY2F0ZSB9fTwvc3Bhbj5cbiAgPC9sYWJlbD5cbjwvc3Bhbj5cbiJdfQ==