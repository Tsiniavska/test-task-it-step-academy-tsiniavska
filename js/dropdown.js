const dropdown = () => {
  const dropdownItems = document.querySelectorAll('.has-dropdown');

  dropdownItems.forEach((item) => {
    const button = item.querySelector('button');
    const menu = item.querySelector('.dropdown');

    button.setAttribute('aria-expanded', 'false');

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';

      // Close all dropdowns
      dropdownItems.forEach((dropdownItem) => {
        const currentButton = dropdownItem.querySelector('button');

        const currentMenu = dropdownItem.querySelector('.dropdown');

        currentButton.setAttribute('aria-expanded', 'false');

        currentMenu.hidden = true;
      });

      // If it was closed → open it
      if (!isOpen) {
        button.setAttribute('aria-expanded', 'true');
        menu.hidden = false;
      }
    });
  });

  // Close on click outside dropdown
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.has-dropdown')) {
      dropdownItems.forEach((item) => {
        const button = item.querySelector('button');
        const menu = item.querySelector('.dropdown');

        button.setAttribute('aria-expanded', 'false');
        menu.hidden = true;
      });
    }
  });
};

export default dropdown;
