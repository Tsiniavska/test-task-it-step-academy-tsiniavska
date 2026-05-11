const initAccordion = () => {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');

    button.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      // Close all open
      faqItems.forEach((el) => el.classList.remove('is-open'));

      // If the clicked element was closed, open it
      if (!isOpen) {
        item.classList.add('is-open');
      }
    });
  });
};

export default initAccordion;
