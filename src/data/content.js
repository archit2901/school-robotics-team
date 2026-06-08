// ============================================================================
//  RoboHawks — SITE CONTENT
//  ---------------------------------------------------------------------------
//  This is the ONLY file you need to edit to update the website's content.
//  Replace the placeholder text, images, links, and people below with your
//  real team info. Images use Unsplash placeholders — swap the `image` URLs
//  for your own photos (drop files in /public and reference them as "/my.jpg").
// ============================================================================

// --- TEAM IDENTITY ----------------------------------------------------------
export const team = {
  name: 'RoboHawks',
  number: '#7821',
  tagline: 'Build. Code. Compete. Inspire.',
  // Short hero blurb under the tagline:
  heroBlurb:
    'We are a student-led high school robotics team designing and building competitive robots — and having a blast doing it.',
  // Used in the footer + contact section:
  established: 2017,
  school: 'Northgate High School',
  location: 'Walnut Creek, CA',
}

// --- NAVIGATION (anchor links match the section ids in App.jsx) --------------
export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Competitions', href: '#competitions' },
  { label: 'Team', href: '#team' },
  { label: 'Join Us', href: '#contact' },
]

// --- ABOUT US ---------------------------------------------------------------
export const about = {
  mission:
    'Our mission is to empower students to become creative problem-solvers and confident leaders through hands-on engineering, while giving back to our community.',
  paragraphs: [
    'Every year during build season, our members spend six intense weeks designing, machining, wiring, and programming a competition robot from the ground up. From CAD models to carbon-fiber chassis, everything is student-built.',
    'Beyond the workshop, we run STEM outreach events for local elementary schools, mentor a rookie middle-school team, and host community demo days to share our love of robotics.',
  ],
  // Quick "what we do" highlight cards:
  highlights: [
    {
      icon: '🛠️',
      title: 'Build Season',
      text: 'Six weeks of design, fabrication, and relentless iteration to ship a competition robot.',
    },
    {
      icon: '💻',
      title: 'Programming',
      text: 'Autonomous routines, computer vision, and driver controls written in Java & Python.',
    },
    {
      icon: '🤝',
      title: 'Outreach',
      text: 'STEM workshops and mentorship that bring engineering to our wider community.',
    },
    {
      icon: '🏆',
      title: 'Competition',
      text: 'We travel across the region to compete, collaborate, and represent our school.',
    },
  ],
}

// --- BIG STAT COUNTERS (animated) -------------------------------------------
export const stats = [
  { label: 'Competitions Attended', value: 24, suffix: '' },
  { label: 'Awards Won', value: 11, suffix: '' },
  { label: 'Active Members', value: 38, suffix: '' },
  { label: 'Years Active', value: 8, suffix: '' },
]

// --- PROJECTS ---------------------------------------------------------------
// Each project supports an expandable "Read more" with `longDescription`.
export const projects = [
  {
    id: 'talon',
    title: 'Talon — Competition Robot 2025',
    image:
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    description:
      'Our flagship swerve-drive robot built for the 2025 season with a fast cycle scoring arm.',
    longDescription:
      'Talon features a custom swerve drivetrain for full omnidirectional movement, a two-stage telescoping arm, and a vision-assisted auto routine that scores 3 game pieces in the first 15 seconds. Built from a CNC-milled aluminum frame to keep weight under 110 lbs.',
    tags: ['Swerve Drive', 'Java', 'CNC Aluminum', 'Limelight Vision'],
  },
  {
    id: 'vision',
    title: 'AprilTag Vision Pipeline',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    description:
      'A real-time computer-vision system that localizes the robot on the field.',
    longDescription:
      'Running on a Raspberry Pi co-processor with OpenCV, this pipeline detects AprilTags at 60 FPS and fuses the pose estimate with wheel odometry through a Kalman filter, giving the drivers sub-2cm positioning accuracy for automated alignment.',
    tags: ['Python', 'OpenCV', 'Raspberry Pi', 'AprilTags'],
  },
  {
    id: 'intake',
    title: 'Modular Quick-Swap Intake',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
    description:
      'A toolless intake module that swaps in under 30 seconds between matches.',
    longDescription:
      'Designed in Onshape and 3D-printed in carbon-fiber nylon, this intake uses compliant wheels and a single quarter-turn latch system so the pit crew can replace a damaged module mid-event without tools — a huge reliability win.',
    tags: ['Onshape CAD', '3D Printing', 'Mechanical Design'],
  },
  {
    id: 'dashboard',
    title: 'Driver Telemetry Dashboard',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    description:
      'A live web dashboard showing battery, subsystem health, and match timers.',
    longDescription:
      'Built with React and NetworkTables, the dashboard streams real-time telemetry from the robot to the driver station — battery voltage, motor temperatures, and a field map of the robot pose — so drivers and the coach can make split-second strategy calls.',
    tags: ['React', 'NetworkTables', 'WebSockets', 'Data Viz'],
  },
  {
    id: 'outreach-kit',
    title: 'Rookie Robot Starter Kit',
    image:
      'https://images.unsplash.com/photo-1561144257-e32e8efc6c4f?auto=format&fit=crop&w=800&q=80',
    description:
      'An open-source beginner robot kit we designed for the teams we mentor.',
    longDescription:
      'To lower the barrier to entry, we created a low-cost, laser-cut chassis kit with step-by-step guides and starter code. We have donated 12 of these kits to local middle-school teams and run build-day workshops to get rookies rolling.',
    tags: ['Outreach', 'Laser Cut', 'Documentation', 'Open Source'],
  },
  {
    id: 'battery-cart',
    title: 'Smart Battery Charging Cart',
    image:
      'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80',
    description:
      'A pit cart that tracks the charge state and health of every battery.',
    longDescription:
      'No more dead batteries at the worst moment. This Arduino-powered cart logs each battery’s charge cycles, internal resistance, and last-used time, displaying a color-coded “ready” status so the pit crew always grabs the strongest pack.',
    tags: ['Arduino', 'Electronics', 'Pit Tools'],
  },
]

// --- ACHIEVEMENTS & AWARDS (timeline, newest first) -------------------------
export const achievements = [
  {
    year: '2025',
    title: 'Regional State Championship Finalist',
    detail: 'Reached the finals at the NorCal State Championship as alliance captain.',
  },
  {
    year: '2025',
    title: 'Innovation in Control Award',
    detail: 'Recognized for our AprilTag vision-based autonomous alignment system.',
  },
  {
    year: '2024',
    title: '1st Place — Silicon Valley Regional',
    detail: 'Won the regional event as the #1 seed alliance captain.',
  },
  {
    year: '2024',
    title: 'Industrial Design Award',
    detail: 'Honored for elegant, robust, and serviceable robot construction.',
  },
  {
    year: '2023',
    title: 'Engineering Inspiration Award',
    detail: 'For outstanding STEM outreach impact in our community.',
  },
  {
    year: '2022',
    title: 'Rookie All-Star — Honorable Mention',
    detail: 'Standout performance among first-year competitive teams.',
  },
]

// --- COMPETITIONS / PARTICIPATIONS (timeline, newest first) -----------------
export const competitions = [
  {
    date: 'Apr 2025',
    name: 'NorCal State Championship',
    location: 'San Jose, CA',
    result: 'Finalist (Alliance Captain)',
  },
  {
    date: 'Mar 2025',
    name: 'Central Valley Regional',
    location: 'Fresno, CA',
    result: 'Quarterfinalist · Innovation in Control Award',
  },
  {
    date: 'Mar 2024',
    name: 'Silicon Valley Regional',
    location: 'San Jose, CA',
    result: '🥇 Winner · Industrial Design Award',
  },
  {
    date: 'Feb 2024',
    name: 'Sacramento Regional',
    location: 'Davis, CA',
    result: 'Semifinalist',
  },
  {
    date: 'Mar 2023',
    name: 'Monterey Bay Regional',
    location: 'Seaside, CA',
    result: 'Engineering Inspiration Award',
  },
  {
    date: 'Mar 2022',
    name: 'Central Valley Regional',
    location: 'Fresno, CA',
    result: 'Rookie Season — Top 16',
  },
]

// --- TEAM MEMBERS (grouped by sub-team) -------------------------------------
// `groups` renders in this order. Add/remove people freely.
export const teamGroups = [
  {
    name: 'Build',
    members: [
      {
        name: 'Maya Chen',
        role: 'Build Captain',
        oneLiner: 'Can torque a bolt and a one-liner with equal precision.',
        image: 'https://i.pravatar.cc/400?img=47',
      },
      {
        name: 'Diego Alvarez',
        role: 'Fabrication Lead',
        oneLiner: 'If it can be milled, he has already milled it twice.',
        image: 'https://i.pravatar.cc/400?img=12',
      },
      {
        name: 'Priya Nair',
        role: 'CAD Designer',
        oneLiner: 'Lives in Onshape, dreams in isometric view.',
        image: 'https://i.pravatar.cc/400?img=45',
      },
    ],
  },
  {
    name: 'Programming',
    members: [
      {
        name: 'Sam Okafor',
        role: 'Software Captain',
        oneLiner: 'Believes every bug is just a feature in disguise.',
        image: 'https://i.pravatar.cc/400?img=33',
      },
      {
        name: 'Lucy Tran',
        role: 'Vision Lead',
        oneLiner: 'Teaches robots to see better than she finds her glasses.',
        image: 'https://i.pravatar.cc/400?img=44',
      },
      {
        name: 'Ethan Park',
        role: 'Controls Engineer',
        oneLiner: 'PID tuning is his cardio.',
        image: 'https://i.pravatar.cc/400?img=15',
      },
    ],
  },
  {
    name: 'Design',
    members: [
      {
        name: 'Zara Idris',
        role: 'Design Captain',
        oneLiner: 'Makes spreadsheets that are somehow beautiful.',
        image: 'https://i.pravatar.cc/400?img=49',
      },
      {
        name: 'Noah Bennett',
        role: 'Graphics & Branding',
        oneLiner: 'Our hoodie designs are undefeated.',
        image: 'https://i.pravatar.cc/400?img=51',
      },
      {
        name: 'Aiko Tanaka',
        role: 'Documentation Lead',
        oneLiner: 'The engineering notebook is her masterpiece.',
        image: 'https://i.pravatar.cc/400?img=20',
      },
    ],
  },
  {
    name: 'Outreach',
    members: [
      {
        name: 'Jordan Reyes',
        role: 'Outreach Captain',
        oneLiner: 'Has never met a STEM event he could not organize.',
        image: 'https://i.pravatar.cc/400?img=68',
      },
      {
        name: 'Hannah Goldberg',
        role: 'Community Liaison',
        oneLiner: 'On a first-name basis with every sponsor in town.',
        image: 'https://i.pravatar.cc/400?img=32',
      },
      {
        name: 'Marcus Lee',
        role: 'Social Media Lead',
        oneLiner: 'Turns build days into viral build-up.',
        image: 'https://i.pravatar.cc/400?img=58',
      },
    ],
  },
]

// --- MENTORS / COACHES ------------------------------------------------------
export const mentors = [
  {
    name: 'Ms. Rebecca Flores',
    role: 'Lead Mentor · Physics Teacher',
    oneLiner: 'Keeps the team grounded and the robots off the ground.',
    image: 'https://i.pravatar.cc/400?img=26',
  },
  {
    name: 'Mr. David Kim',
    role: 'Engineering Mentor · Mechanical Engineer',
    oneLiner: 'Volunteer dad turned full-time machining wizard.',
    image: 'https://i.pravatar.cc/400?img=53',
  },
]

// --- CONTACT / SOCIAL -------------------------------------------------------
export const contact = {
  email: 'team@robohawks.org',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/robohawks', handle: '@robohawks' },
    { label: 'YouTube', href: 'https://youtube.com/@robohawks', handle: '@robohawks' },
    { label: 'GitHub', href: 'https://github.com/robohawks', handle: '/robohawks' },
  ],
  // Sponsor callout shown in the Contact section:
  sponsor: {
    heading: 'Become a Sponsor',
    text: 'Your support funds parts, travel, and tools — and helps the next generation of engineers grow. Sponsors get their logo on our robot, banner, and team apparel.',
    cta: 'Sponsor Us',
  },
}
