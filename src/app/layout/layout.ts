import { Component } from '@angular/core';
import { Router, RouterModule, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Breadcrumb } from '../component/shared/breadcumb/breadcumb';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, Breadcrumb, RouterOutlet, FormsModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

  quickQuery: any;

  constructor(private router: Router) {}

  goSearch(): void {
    const q = (this.quickQuery || '').trim();
    this.router.navigate(['/busqueda'], { queryParams: { q } });
  }

}
