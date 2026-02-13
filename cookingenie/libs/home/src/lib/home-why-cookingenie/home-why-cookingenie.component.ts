import { Component } from '@angular/core';

@Component({
  selector: 'cg-home-why-cookingenie',
  templateUrl: './home-why-cookingenie.component.html',
  styleUrls: ['./home-why-cookingenie.component.scss'],
})
export class HomeWhyCookingenieComponent {

  public data = [
    {
      iconName: "i-shield",
      title: "Food safety and hygiene",
      content: "<p>CookinGenie prioritizes safety!</br> Chef are ServSafe certified and </br>follow CDC & FDA guidelines.</p>"
    },
    {
      iconName: "i-calendar",
      title: "Convenience",
      content: "<p>Save time on shopping, cooking, </br>and cleaning!</p>"
    },
    {
      iconName: "i-chef-hat",
      title: "Diverse chefs",
      content: "<p>Chefs for all budgets and cuisines offering a world-class cooking experience.</p>"
    },
    {
      iconName: 'i-dietary',
      title: 'Dietary needs',
      content: "<p>Work with your chef to co-create a menu that fully takes care of all your guests’ special needs, within your budget.</p>"
    },
    {
      iconName: "i-customer-support",
      title: "Customer support",
      content: "<p>Contact Us 24/7 via email, phone </br>or chat.</p>"
    },
    {
      iconName: "i-payment",
      title: "Secured payment",
      content: "<p>Your payment is only released to the </br>chef after your booking is complete.</p>"
    },
    {
      iconName: "i-refund",
      title: "Cancellations and refunds",
      content: "<p>You can cancel and receive a full refund up till 7 days before your order date.</p>"
    }
  ]
}
