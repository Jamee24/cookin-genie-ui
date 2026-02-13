import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionComponent } from '@cookingenie/accordion';

@Component({
  selector: 'cg-gift-card-faq',
  standalone: true,
  imports: [CommonModule,AccordionComponent],
  templateUrl: './gift-card-faq.component.html'
})
export class GiftCardFAQComponent {

  itemList = [
    {
      title: "Do I need to register to place an order using the gift card?",
      content: "Yes. We need the recipient’s cell phone number (and optionally an email address) to redeem the card."
    },
    {
      title: "What is the estimated time of delivery of the card?",
      content: "Unless it is a custom card design, all cards are available for download/print immediately on purchase."
    },
    {
      title: "How will the gift card be delivered?",
      content: "You can choose from one of three options. Email or SMS the gift card or print out the card you purchased. The recipient will instantly get the electronic gift card by email or SMS."
    },
    {
      title: "What is the validity of gift cards?",
      content: "All cards are valid up to a year from purchase for use on cookingenie.com."
    },
    {
      title: "Where are CookinGenie gift cards accepted?",
      content: "All gift cards can be redeemed on CookinGenie.com to book any genie, menu, date, time and city."
    },
    {
      title: "How do I return a gift card?",
      content: "Unfortunately, gift cards once purchased cannot be refunded or returned."
    },
    {
      title: "Do you send a sales invoice with the order?",
      content: "When you purchase the gift card, you will receive an invoice on your registered email. If you need a custom invoice made towards your business, please contact <a href='mailto:support@cookingenie.com'>support@cookingenie.com</a>"
    },
    {
      title: "Can I buy multiple gift cards?",
      content: "Yes! Each gift card can be added separately to your shopping cart. Then you can buy multiple gift cards at checkout as a single purchase."
    },
    {
      title: "How do I use CookinGenie gift card with a credit card when placing an order?",
      content: "If your order amount exceeds the amount of the gift card, you can put the balance on any credit or debit cards accepted at cookingenie.com (we accept most major credit and debit cards). If your order amount is less than the gift card amount, the balance will stay on your card and can be used for any future order."
    },
    {
      title: "How can I reload my CookinGenie gift card?",
      content: "We do not offer the facility to reload a gift card since you can easily purchase and redeem a new gift card."
    },
    {
      title: "Can I have my gift card details re-sent?",
      content: "Yes, simply email your name to <a href='mailto:support@cookingenie.com'>support@cookingenie.com</a> to have the gift card re-sent or have a new one issued in case you lose the original email."
    },
    {
      title: "Will a fee be charged for redeeming a CookinGenie gift card?",
      content: "No! We want the recipient to enjoy the full value of your gift. No additional fee is charged to redeem a CookinGenie gift card."
    },
    {
      "title": "Is the gift card transferable?",
      content: "Yes. Unused gift cards may be shared with friends & family."
    }
  ]

}
