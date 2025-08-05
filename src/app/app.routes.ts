import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { ProfileView } from './profile/profile';
import { Dashboard } from './dashboard/dashboard';
import { provideRouter } from '@angular/router';
// import { RFQComponent } from './rfq/rfq'; // Assuming RFQComponent is defined in rfq/rfq.component.ts
import { PoComponent } from './po/po'; // Assuming PoComponent is defined in po/po.component.ts
import { GrComponent } from './gr/gr';
import { RfqsComponent } from './rfqs/rfqs';
import { Financialsheet } from './financialsheet/financialsheet';
import { PaymentAging } from './payment-aging/payment-aging';
import { Cmdm } from './cmdm/cmdm';
import { Invoice } from './invoice/invoice';



export const routes: Routes = [
  { path: '', component: Login },
  {
    path: 'home',
    component: Home,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard },
      { path: 'profile', component: ProfileView },
      // { path: 'rfq', component: RFQComponent },
      { path: 'rfqs', component: RfqsComponent },
      { path: 'po', component: PoComponent },
      { path: 'gr', component: GrComponent },
      { path: 'financialsheet', component: Financialsheet },
      { path: 'payment-aging', component: PaymentAging },
      { path: 'cmdm', component: Cmdm },
      { path: 'invoice', component: Invoice },

      // Add more child routes here like financial-sheet, etc.
    ]
  },
  { path: 'profile', component: ProfileView }
];

export const appRouterProviders = [
  provideRouter(routes),
];
