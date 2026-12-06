import { useState } from 'react';
import Candidate from './components/Candidate';
import Scoreboard from './components/Scoreboard';


function App() {
  const [candidates, setCandidates] = useState([
    {      id: 1, name: 'Mimi', image: 'צילום מסך 2026-12-06 144905.png', votes: 0 , color: '#3b82f6' },
    {     id: 2, name: 'Chumie', image: 'צילום מסך 2026-12-06 145004.png', votes: 0 , color: '#06b6d4' },
    {      id: 3, name: 'Esty', image: 'צילום מסך 2026-12-06 145146.png', votes: 0 , color: '#f43f5e' },
    {  id: 4, name: 'Henny', image: 'צילום מסך 2026-12-06 145151.png', votes: 0 , color: '#f59e0b' },
       { id: 5, name: 'Rochelle', image: 'צילום מסך 2026-12-06 145200.png',  votes: 0, color: '#10b981' },
    {      id: 6, name: 'Dvoiry', image: 'צילום מסך 2026-12-06 145258.png', votes: 0 , color: '#8b5cf6' },
  ]);


  const handleVote = (id) => {
    setCandidates(
      candidates.map((c) =>
        c.id === id ? { ...c, votes: c.votes + 1 } : c
      )
    );
  };


  const handleUndo = (id) => {
    setCandidates(
      candidates.map((c) =>
        c.id === id && c.votes > 0 ? { ...c, votes: c.votes - 1 } : c
      )
    );
  };


  const handleReset = () => {
    setCandidates(
      candidates.map((c) => ({ ...c, votes: 0 }))
    );
  };


  const maxVotes = Math.max(...candidates.map((c) => c.votes));
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);


  return (
    <div style={{ direction: 'rtl', maxWidth: '1000px', margin: '0 auto', padding: '30px 20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '28px' }}>
        <div style={{ fontSize: '14px', color: '#94a3b8', letterSpacing: '1px', marginBottom: '6px' }}>
          🗳️ סימולטור הבחירות • ועד הכיתה
        </div>
        <h1 style={{ fontSize: '42px', fontWeight: '900', margin: 0 }}>
          הדרך ל-<span style={{ color: '#fbbf24', textShadow: '0 0 25px rgba(251, 191, 36, 0.5)' }}>פסגה</span>
        </h1>
      </header>


      <Scoreboard candidates={candidates} onReset={handleReset} />


      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px' }}>
        {candidates.map((candidate) => (
          <Candidate
            key={candidate.id}
            candidate={candidate}
            totalVotes={totalVotes}
            isLeader={maxVotes > 0 && candidate.votes === maxVotes}
            onVote={handleVote}
            onUndo={handleUndo}
          />
        ))}
      </div>
    </div>
  );
}


export default App;