import HeaderBox from "@/components/HeaderBox"
import TotalBalanceBox from "@/components/TotalBalanceBox";
import RightSidebar from "@/components/RightSidebar";
const Home = () => {
  const loggedIn ={firstName: 'Prajin',lastName:'Khatiwada', email:'fatteyjung@gmail.com'};
  return (
    <section className='home'>
      <div className='home-content'>
        <header className='home-header'>
          <HeaderBox
          type="greeting"
          title="Welcome"
          user={loggedIn?.firstName || 'Guest'}
          subtext="Access and manage your account and transactions efficiently."
          />
          <TotalBalanceBox
          accounts={[]}
          totalBanks={1}
          totalCurrentBalance={1250.35}
          />
        </header>
        Recent Trasnactions
      </div>
<RightSidebar
user={loggedIn}
transactions={[]}
banks={[{currentBalance:125.56},{currentBalance:500.07}]}
/>
    </section>
  )
}

export default Home