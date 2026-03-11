import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../../services/client/client.service';
import { Client } from '../../../models/client.model';
import { finalize } from 'rxjs/operators';
import {
  CardComponent, CardHeaderComponent, CardBodyComponent,
  TableDirective, SpinnerComponent
} from '@coreui/angular';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    CommonModule, CardComponent, CardHeaderComponent, CardBodyComponent,
    TableDirective, SpinnerComponent
  ],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent implements OnInit {
  clients: Client[] = [];
  loading = false;
  error = '';

  private clientService = inject(ClientService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.fetchClients();
  }

  fetchClients(): void {
    this.loading = true;
    this.clientService.getAdminClients().subscribe({
      next: (data) => {
        this.clients = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load clients';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }
}
