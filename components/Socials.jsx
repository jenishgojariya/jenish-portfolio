import Link from "next/link";

import {
  RiYoutubeLine,
  RiInstagramLine,
  RiFacebookLine,
  RiDribbbleLine,
  RiGithubLine,
  RiPinterestLine,
  RiLinkedinLine,
  RiCodeBoxLine,
  RiNpmjsLine,
} from "react-icons/ri";

export const socialData = [
  {
    name: "NPM",
    link: "https://www.npmjs.com/~jenish_gojariya",
    Icon: RiNpmjsLine,
  },
  {
    name: "Instagram",
    link: "https://instagram.com/jenish_gojariya",
    Icon: RiInstagramLine,
  },
  // {
  //   name: "Facebook",
  //   link: "https://facebook.com",
  //   Icon: RiFacebookLine,
  // },
  {
    name: "CodeSandBox",
    link: "https://codesandbox.io/dashboard/recent?workspace=ws_WPDScjUFZUWXseS2ttxbrX",
    Icon: RiCodeBoxLine,
  },
  // {
  //   name: "Pinterest",
  //   link: "https://pinterest.com",
  //   Icon: RiPinterestLine,
  // },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/jenishg25/",
    Icon: RiLinkedinLine,
  },
  {
    name: "Github",
    link: "https://github.com/jenishgojariya",
    Icon: RiGithubLine,
  },
];

const Socials = () => {
  return (
    <div className="flex items-center gap-x-5 text-lg">
      {socialData.map((social, i) => (
        <Link
          key={i}
          title={social.name}
          href={social.link}
          target="_blank"
          rel="noreferrer noopener"
          className={`${
            social.name === "Github"
              ? "bg-accent rounded-full p-[5px] hover:text-white"
              : "hover:text-accent"
          } transition-all duration-300`}
        >
          <social.Icon aria-hidden />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
};

export default Socials;
