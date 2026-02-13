import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatHistoryComponent } from './component/chat-history/chat-history.component';
import { ChatWelcomePageComponent } from './component/chat-welcome-page/chat-welcome-page.component';
import { ChatOrderInfoComponent } from './component/chat-order-info/chat-order-info.component';
import { ChatRoutingDeclarations, ChatRoutingModule } from './chat-routing.module';
import { ChatWindowComponent } from './component/chat-window/chat-window.component';
import { ChatListComponent } from './component/chat-list/chat-list.component';
import { ClickOutsideDirective, DateAgoByPipe, GroupByPipe, NiceDateFormatPipe } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    ChatRoutingDeclarations,
    ChatWindowComponent,
    ChatWelcomePageComponent,
    ChatOrderInfoComponent,
    ChatHistoryComponent,
    ChatListComponent,
    NiceDateFormatPipe
  ],
  imports: [
    CommonModule,
    ChatRoutingModule,
    IconsComponent,
    GroupByPipe,
    DateAgoByPipe,
    ButtonModule,
    FormsModule,
    ClickOutsideDirective,
  ],
})
export class ChatModule { }
