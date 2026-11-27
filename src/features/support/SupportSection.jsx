import FAQAccordion from '../../components/support/FAQAccordion';
import PosterCollage from '../../components/support/PosterCollage';
import { FAQ_ITEMS } from './faqItems';
import SupportForm from './SupportForm';

/** Heading, FAQ, collage and form. Used on the Support page (as="h1") and on Home (as="h2"). */
export default function SupportSection({ as: Heading = 'h2' }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <Heading className="font-display text-4xl uppercase leading-none tracking-display sm:text-5xl">Welcome to our support page!</Heading>
        <p className="mb-6 mt-3 max-w-md text-sm text-muted">We’re here to help you with any problems you may be having with our product.</p>
        <FAQAccordion items={FAQ_ITEMS} />
        <div className="mt-6"><PosterCollage /></div>
      </div>
      <SupportForm />
    </div>
  );
}
