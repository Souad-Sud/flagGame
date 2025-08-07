'use client';

type ResultProps = {
  outcome: string;
  country: string;
};

const Result = ({ outcome, country }: ResultProps) => {
  return (
    <div className={`${outcome} p-6 text-center border-2 rounded-2xl m-12`}>
      {outcome === "right" ? (
        <>
          <h3>Congratulations!!!</h3>
          <p>You gussed {country} correct</p>
        </>
      ) : (
        <>
          <h3>Bad luck!!!</h3>
          <p>Your guess is wrong, the flag belongs to {country}</p>
        </>
      )}
    </div>
  );
};

export default Result;
