import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FuseSearchBarModule, FuseShortcutsModule } from '../../../../@fuse/components';
import { FuseSharedModule } from '../../../../@fuse/shared.module';

import { ToolbarComponent } from './toolbar.component';
import {XsegundoService} from '../../../main/apps/scrumboard/clock/service/xsegundo.service';
import { ClockComponent } from 'src/app/main/apps/scrumboard/clock/clock.component';

//import { FuseSearchBarModule, FuseShortcutsModule } from '@fuse/components';
//import { FuseSharedModule } from '@fuse/shared.module';

//import { ToolbarComponent } from 'app/layout/components/toolbar/toolbar.component';

@NgModule({
    declarations: [
        ToolbarComponent,
        ClockComponent    
    ],
    imports     : [
        RouterModule,
        MatButtonModule,
        MatIconModule,
        MatMenuModule,
        MatToolbarModule,        
        FuseSharedModule,
        FuseSearchBarModule,
        FuseShortcutsModule           
    ],
    providers: [
        XsegundoService
    ],
    exports     : [
        ToolbarComponent
    ]
})
export class ToolbarModule
{
}
