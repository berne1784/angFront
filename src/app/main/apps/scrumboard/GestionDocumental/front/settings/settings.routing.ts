import { Routes } from '@angular/router';
import { AdminDocsComponent } from '../admin-docs/admin-docs.component';
import { AdminFlowComponent } from '../admin-flow/admin-flow.component';
import { AdminParamUserComponent } from '../admin-param-user/admin-param-user.component';
import { AdminFlowuserComponent } from '../admin-flowuser/admin-flowuser.component';
import { AdminPermComponent } from '../admin-perm/admin-perm.component';
import { AdminProDocComponent } from '../admin-pro-doc/admin-pro-doc.component';
import { AdminTemaComponent } from '../admin-tema/admin-tema.component';
import { AdminTipologyComponent } from '../admin-tipology/admin-tipology.component';
import { AdminUserComponent } from '../admin-user/admin-user.component';
import { AdminRolComponent } from '../admin-rol/admin-rol.component';
import { AdminCargoComponent } from '../admin-cargo/admin-cargo.component';
import { SolCambiosComponent } from '../sol-cambios/sol-cambios.component';

export const SettingsRoutes: Routes = [
  
    { path: 'docs',      component: AdminDocsComponent },
    { path: 'user',   component: AdminUserComponent },
    { path: 'tipologia',   component:  AdminTipologyComponent},
    { path: 'permisos',   component:  AdminPermComponent},
    { path: 'temas',   component:  AdminTemaComponent},
    { path: 'pro_doc',   component:  AdminProDocComponent},
    { path: 'rol',   component:  AdminRolComponent},
    { path: 'rol',   component:  AdminRolComponent},
    { path: 'cargo',   component:  AdminCargoComponent},
    { path: 'flujo',   component:  AdminFlowComponent},
    { path: 'flujousua',   component:  AdminFlowuserComponent},
    { path: 'paramuser',   component:  AdminParamUserComponent},
    { path: 'solcambio',   component:  SolCambiosComponent}
];