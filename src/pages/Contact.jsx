import ContactForm from '../components/ContactForm';

/**
 * Contact page component
 * Displays contact form and booking information
 */
const Contact = () => {
  return (
    <div className="section-padding">
      <div className="container-custom">
        <h1 className="text-4xl font-bold text-textPrimary mb-4 text-center">Contact</h1>
        <p className="text-lg text-textSecondary mb-12 text-center max-w-3xl mx-auto">
          Get in touch to discuss career opportunities, architecture reviews, or consulting
          engagements. I'm available for 30-minute and 60-minute calls.
        </p>

        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;

