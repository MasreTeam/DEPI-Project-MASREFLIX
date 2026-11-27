import PageContainer from '../../components/layout/PageContainer';

function LegalPage({ title, intro, sections }) {
  return (
    <PageContainer as="article" className="py-10 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">MASREFLIX</p>
        <h1 className="mt-1 font-display text-4xl uppercase leading-none tracking-display sm:text-5xl">{title}</h1>
        <p className="mt-3 leading-relaxed text-muted">{intro}</p>
        {sections.map((s) => (
          <section key={s.heading} className="mt-10 border-t border-line/60 pt-6">
            <h2 className="font-display text-xl uppercase tracking-display">{s.heading}</h2>
            {s.body.map((text) => <p key={text} className="mt-2 leading-relaxed text-ink/85">{text}</p>)}
          </section>
        ))}
      </div>
    </PageContainer>
  );
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="MASREFLIX is a practice project built to demonstrate a movie discovery interface. These terms describe what that means for you."
      sections={[
        { heading: 'A demonstration, not a service', body: ['MASREFLIX does not stream, sell or distribute movies. Buttons such as “Watch now” open information pages only.'] },
        { heading: 'Demo sign-in', body: ['Signing in or creating an account is a front-end demonstration. No password is stored or verified, and it does not protect any information.'] },
        { heading: 'Movie data', body: ['Movie information and images come from TMDB when a key is configured, and from built-in fictional demo data otherwise. This product uses the TMDB API but is not endorsed or certified by TMDB.'] },
        { heading: 'Support form', body: ['The support form is a demonstration. Submitting it does not send a message to anyone.'] },
        { heading: 'No warranty', body: ['The project is provided as is, without warranties of any kind, and may change or stop working at any time.'] },
      ]}
    />
  );
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="MASREFLIX has no server of its own. This page explains what stays in your browser and what other services can see."
      sections={[
        { heading: 'What is stored in your browser', body: ['Your theme choice, watchlist and tier list are saved in your browser’s local storage on your device. If you use the demo sign-in, the name and email you enter are kept in browser storage too: local storage when you choose “Remember me”, or session storage that clears when the tab closes otherwise. This app does not send them to any server.', 'You can remove them at any time by clearing this site’s data in your browser settings.'] },
        { heading: 'The support form', body: ['What you type into the support form stays in the page while you use it. It is not transmitted or stored, because delivery is not configured in this demo.'] },
        { heading: 'Requests to other services', body: ['When a TMDB key is configured, your browser requests movie data and images directly from TMDB, which can see your IP address and browser details as with any web request. Fonts are loaded from Google Fonts in the same way.'] },
        { heading: 'Cookies', body: ['This app does not set cookies itself; it uses local storage as described above. Third-party services mentioned here may have their own policies.'] },
        { heading: 'Analytics and advertising', body: ['This project includes no analytics, tracking or advertising.'] },
      ]}
    />
  );
}
