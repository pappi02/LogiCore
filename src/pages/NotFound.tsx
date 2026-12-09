import React from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { Button } from '../components/atoms/Button';
import { PageHero } from '../components/layout/PageHero';

export const NotFound: React.FC = () => (
  <PageHero
    size="lg"
    eyebrow={<span style={{ paddingLeft: 6 }}>Error 404</span>}
    title="This page does not exist."
    subtitle="The link may be old or mistyped. Head back home, or tell us what you were looking for."
    actions={
      <>
        <Button href="/" size="lg" variant="light" icon={<ArrowLeft />}>
          Back to home
        </Button>
        <Button href="/contact" size="lg" variant="outlineLight" icon={<MessageCircle />}>
          Contact us
        </Button>
      </>
    }
  />
);
