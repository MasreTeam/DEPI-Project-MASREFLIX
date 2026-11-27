import PageContainer from '../../components/layout/PageContainer';
import SupportSection from './SupportSection';

export default function SupportPage() {
  return (
    <PageContainer className="py-10 lg:py-16">
      <SupportSection as="h1" />
    </PageContainer>
  );
}
