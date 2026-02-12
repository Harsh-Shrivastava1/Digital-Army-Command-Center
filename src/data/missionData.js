// Mission Data - 6 Hardcoded Missions
export const missions = [
    {
        id: 'night-watch',
        name: 'Operation Night Watch',
        location: 'Arctic Base Alpha',
        difficulty: 'Medium',
        duration: '6 hours',
        rewardXP: 100,
        shortBrief: 'Secure the northern perimeter against hostile reconnaissance.',
        fullBriefing: 'Intelligence reports indicate increased enemy activity near Arctic Base Alpha. Your mission is to establish a secure perimeter and monitor all incoming signals. Extreme weather conditions expected.',
        objective: 'Establish defensive positions and maintain 24-hour surveillance of the northern sector.',
        background: 'Recent satellite imagery shows unusual movement patterns in the Arctic region. Command suspects a coordinated reconnaissance effort.',
        riskLevel: 'Moderate',
        requiredSkills: ['Cold Weather Operations', 'Surveillance', 'Communications'],
        commanderNote: 'Stay alert. The Arctic is unforgiving, and so is the enemy.'
    },
    {
        id: 'desert-shield',
        name: 'Desert Shield Protocol',
        location: 'Sahara Outpost',
        difficulty: 'High',
        duration: '8 hours',
        rewardXP: 200,
        shortBrief: 'Protect supply convoy through hostile desert territory.',
        fullBriefing: 'A critical supply convoy must reach Outpost Delta within 8 hours. Enemy forces have been spotted along the route. Your team will provide armed escort and tactical support.',
        objective: 'Ensure safe passage of supply convoy from Base Charlie to Outpost Delta.',
        background: 'Outpost Delta is running critically low on supplies. This convoy is their lifeline.',
        riskLevel: 'High',
        requiredSkills: ['Desert Warfare', 'Convoy Protection', 'Combat Tactics'],
        commanderNote: 'Failure is not an option. Those soldiers are counting on you.'
    },
    {
        id: 'cyber-strike',
        name: 'Silent Cyber Strike',
        location: 'Classified Location',
        difficulty: 'Extreme',
        duration: '12 hours',
        rewardXP: 400,
        shortBrief: 'Infiltrate enemy network and extract classified intelligence.',
        fullBriefing: 'A hostile nation-state has developed advanced cyber weapons. Your mission is to penetrate their network, extract intelligence on their capabilities, and plant surveillance malware without detection.',
        objective: 'Breach enemy firewall, extract data, deploy surveillance tools, exit undetected.',
        background: 'Our cyber defense has detected multiple intrusion attempts. We need to know what they know.',
        riskLevel: 'Critical',
        requiredSkills: ['Cyber Warfare', 'Network Penetration', 'Stealth Operations'],
        commanderNote: 'One mistake and you\'ll trigger their countermeasures. Stay invisible.'
    },
    {
        id: 'iron-dome',
        name: 'Iron Dome Relay',
        location: 'Mountain Base Echo',
        difficulty: 'Low',
        duration: '4 hours',
        rewardXP: 50,
        shortBrief: 'Repair and calibrate missile defense relay station.',
        fullBriefing: 'The Iron Dome relay station at Mountain Base Echo has experienced technical failures. Your team will perform diagnostics, repairs, and recalibration to restore full defensive capability.',
        objective: 'Restore relay station to 100% operational status and run full system diagnostics.',
        background: 'Without this relay, our missile defense coverage has a critical gap in the eastern sector.',
        riskLevel: 'Low',
        requiredSkills: ['Technical Engineering', 'Systems Diagnostics', 'Mountain Operations'],
        commanderNote: 'Routine maintenance, but critical to our defense grid. Get it done right.'
    },
    {
        id: 'shadow-recon',
        name: 'Shadow Recon',
        location: 'Urban Zone 7',
        difficulty: 'High',
        duration: '10 hours',
        rewardXP: 200,
        shortBrief: 'Conduct covert reconnaissance in hostile urban environment.',
        fullBriefing: 'Enemy forces have established a command post in Urban Zone 7. Your mission is to infiltrate the area, gather intelligence on their operations, and identify key targets for future strikes.',
        objective: 'Infiltrate Zone 7, photograph enemy installations, identify command structure, exfiltrate safely.',
        background: 'Zone 7 was abandoned during the conflict. Now it\'s their stronghold.',
        riskLevel: 'High',
        requiredSkills: ['Urban Warfare', 'Stealth', 'Intelligence Gathering'],
        commanderNote: 'You\'ll be deep in enemy territory. Trust your training.'
    },
    {
        id: 'phantom-protocol',
        name: 'Phantom Protocol',
        location: 'Naval Station Bravo',
        difficulty: 'Medium',
        duration: '7 hours',
        rewardXP: 100,
        shortBrief: 'Secure naval station and neutralize submarine threat.',
        fullBriefing: 'An unidentified submarine has been detected near Naval Station Bravo. Your team will deploy anti-submarine countermeasures and secure the station perimeter until the threat is neutralized.',
        objective: 'Deploy sonar buoys, track submarine, coordinate with naval assets, secure perimeter.',
        background: 'This submarine has been shadowing our fleet for weeks. Time to send a message.',
        riskLevel: 'Moderate',
        requiredSkills: ['Naval Operations', 'Anti-Submarine Warfare', 'Tactical Coordination'],
        commanderNote: 'The ocean hides many secrets. Don\'t let this sub be one of them.'
    }
]

export const getMissionById = (id) => {
    return missions.find(mission => mission.id === id)
}

export const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
        case 'Low': return 'text-green-500 border-green-500'
        case 'Medium': return 'text-yellow-500 border-yellow-500'
        case 'High': return 'text-orange-500 border-orange-500'
        case 'Extreme': return 'text-red-500 border-red-500'
        default: return 'text-gray-500 border-gray-500'
    }
}
