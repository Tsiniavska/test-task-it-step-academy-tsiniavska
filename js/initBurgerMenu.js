const initBurgerMenu = () => {
  const burger = document.getElementById('js-burger');
  const navigation = document.getElementById('js-navigation');
  const navLinks = navigation?.querySelectorAll('a[href^="#"]') || [];

  if (!burger || !navigation) return;

  // Open menu
  const openBurgerMenu = () => {
    burger.classList.add('header-burger--open');
    navigation.classList.add('navigation--open');
    document.body.style.overflow = 'hidden';
  };

  // Close menu
  const closeBurgerMenu = () => {
    burger.classList.remove('header-burger--open');
    navigation.classList.remove('navigation--open');
    document.body.style.overflow = '';
  };

  // Click on the burger
  burger.addEventListener('click', () => {
    if (burger.classList.contains('header-burger--open')) {
      closeBurgerMenu();
    } else {
      openBurgerMenu();
    }
  });

  // Close menu when resize > 1024px
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      if (window.innerWidth > 1024) closeBurgerMenu();
    }, 100);
  });

  // Click on a menu item: smooth scroll and close the menu
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      closeBurgerMenu();
    });
  });
};

export default initBurgerMenu;
