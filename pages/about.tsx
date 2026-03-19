import { GetStaticProps } from "next";

interface AboutProps {
  time: string;
}

export default function About({ time }: AboutProps) {
  return (
    <div>
      <h1>About Page (SSG)</h1>
      <p>Generated at: {time}</p>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      time: new Date().toISOString(),
    },
  };
};