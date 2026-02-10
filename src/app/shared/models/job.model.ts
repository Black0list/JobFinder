export interface Job {
  id?: number,
  title: string;
  company: {
    display_name: string;
  };
  location: {
    display_name: string;
  };
  salary_min: number;
  salary_max: number;
  contract_time: string;
  category: {
    label: string;
  };
  description: string;
  redirect_url: string;
}
