const NavBar = (props) => {
  const links = [
    {
      title: 'Blog',
      url: 'https://blog.jasonniebauer.com'
    },
    {
      title: 'GitHub',
      url: 'https://github.com/jasonniebauer'
    },
    {
      title: 'LinkedIn',
      url: 'https://www.linkedin.com/in/jasonniebauer',
    },
  ];

  const navigationLinks = links.map(link =>
    <a
      key={link.title}
      href={link.url}
    >{link.title}</a>
  );

  return (
    <nav>
      {navigationLinks}
    </nav>
  );
}

export default NavBar;