import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChatScreenComponent } from './component/chat-screen/chat-screen.component';
import { ChatWelcomePageComponent } from './component/chat-welcome-page/chat-welcome-page.component';
import { ChatListComponent } from './component/chat-list/chat-list.component';
import { ChatWindowComponent } from './component/chat-window/chat-window.component';
import { ChatOrderInfoComponent } from './component/chat-order-info/chat-order-info.component';
import { ChatHistoryComponent } from './component/chat-history/chat-history.component';
const routes: Routes = [
  {
    path: '',
    component: ChatScreenComponent,
  },
  {
    path: 'welcome',
    component: ChatWelcomePageComponent,
  },
  {
    path: 'chat-list',
    component: ChatListComponent,
  },
  {
    path: 'chat-window',
    component: ChatWindowComponent,
  },
  {
    path: 'chat-order-info',
    component: ChatOrderInfoComponent,
  },
  {
    path: 'chat-history',
    component: ChatHistoryComponent
  },
  {
    path: ':oId/:sId', component: ChatScreenComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChatRoutingModule {}
export const ChatRoutingDeclarations = [ChatScreenComponent];
