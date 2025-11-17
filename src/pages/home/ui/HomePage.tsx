
import { HomeInfo } from '@/widgets/home-info';
import { CsvUpload } from '@/widgets/csv-upload';
import { Statistics } from '@/widgets/statistics';

export const HomePage = () => {
  return (
    <>
      <HomeInfo />
      <CsvUpload />
      <Statistics />
    </>
  );
};

