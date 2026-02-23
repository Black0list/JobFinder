import { Component, signal, OnInit } from '@angular/core';
import { JobsService } from '../../core/services/jobs.service';
import { ToastService } from '../../core/services/toast.service';
import { JobItemComponent } from '../job-item/job-item.component';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Job } from '../../shared/models/job.model';
import { debounceTime, distinctUntilChanged, switchMap, of } from 'rxjs';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [
    JobItemComponent,
    ReactiveFormsModule
  ],
  templateUrl: './jobs.component.html'
})
export class JobsComponent implements OnInit {

  jobs = signal<Job[]>([]);
  filteredJobs = signal<Job[]>([]);
  filterForm!: FormGroup;
  
  // Pagination
  currentPage = signal(1);
  totalResults = signal(0);
  resultsPerPage = 10;
  totalPages = signal(0);
  loading = signal(false);

  constructor(private jobsService: JobsService, private toast: ToastService, private fb: FormBuilder) { }

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      searchKeyword: [''],
      selectedLocation: ['']
    });

    this.filterForm.valueChanges.pipe(
      distinctUntilChanged(),
      switchMap(filters => of(this.applyFilters(filters)))
    ).subscribe(filtered => {
      this.filteredJobs.set(filtered);
    });

    this.loadJobs(1);
  }

  loadJobs(page: number): void {
    this.loading.set(true);
    this.currentPage.set(page);
    
    this.jobsService.getJobs(page).subscribe({
      next: (value: any) => {
        this.jobs.set(value.results);
        this.totalResults.set(value.count || 0);
        this.totalPages.set(Math.ceil((value.count || 0) / this.resultsPerPage));
        this.filteredJobs.set(this.applyFilters(this.filterForm.value));
        this.loading.set(false);
      },
      error: () => {
        this.toast.showError("Error fetching jobs");
        this.jobs.set([]);
        this.filteredJobs.set([]);
        this.loading.set(false);
      }
    });
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages() && page !== this.currentPage()) {
      this.loadJobs(page);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.loadJobs(this.currentPage() + 1);
    }
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.loadJobs(this.currentPage() - 1);
    }
  }

  getPageNumbers(): number[] {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];
    
    let start = Math.max(1, current - 2);
    let end = Math.min(total, start + 4);
    
    if (end - start < 4) {
      start = Math.max(1, end - 4);
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    
    return pages;
  }

  private applyFilters(filters: any): Job[] {
    const { searchKeyword, selectedLocation } = filters;
    const keyword = (searchKeyword || '').toLowerCase();
    const location = (selectedLocation || '').toLowerCase();

    return this.jobs().filter(job => {
      const matchesKeyword = (job.title || '').toLowerCase().includes(keyword);
      const matchesLocation = !location ||
        (job.location?.display_name || '').toLowerCase().includes(location);
      return matchesKeyword && matchesLocation;
    });
  }
}
