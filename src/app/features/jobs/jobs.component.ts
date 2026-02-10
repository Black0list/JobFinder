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
    this.jobsService.getJobs(page).subscribe({
      next: (value: any) => {
        this.jobs.set(value.results);
        this.filteredJobs.set(this.applyFilters(this.filterForm.value));
      },
      error: () => {
        this.toast.showError("Error fetching jobs");
        this.jobs.set([]);
        this.filteredJobs.set([]);
      }
    });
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
