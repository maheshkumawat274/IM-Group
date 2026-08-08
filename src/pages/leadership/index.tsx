
import GlobalNetwork from '@/src/components/ui/leadership/GlobalNetwork'
import LeadershipHero from '@/src/components/ui/leadership/LeadershipHero'
import ChairmansMessage from '@/src/components/ui/leadership/LeadershipMessageCeo'
import LeadershipPrinciples from '@/src/components/ui/leadership/LeadershipPrinciples'
import LeadershipTimeline from '@/src/components/ui/leadership/LeadershipTimeline'
import React from 'react'

const LeadershipPage = () => {
  return (
    <>
     <LeadershipHero/>
     <ChairmansMessage/>
     <GlobalNetwork/>
    
     <LeadershipTimeline/>
     <LeadershipPrinciples/>
    </>
  )
}

export default LeadershipPage