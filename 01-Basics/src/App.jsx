import Card from './components/card'


const App = () => {

  const jobs = [
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png",
      companyName: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$45/hr",
      location: "Menlo Park, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      companyName: "Amazon",
      datePosted: "10 weeks ago",
      post: "Cloud Solutions Architect",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$90/hr",
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
      companyName: "Netflix",
      datePosted: "2 weeks ago",
      post: "UI/UX Designer",
      tag1: "Part Time",
      tag2: "Mid Level",
      pay: "$55/hr",
      location: "Los Gatos, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      companyName: "Google",
      datePosted: "4 days ago",
      post: "Backend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$50/hr",
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      companyName: "Apple",
      datePosted: "1 week ago",
      post: "React Native Developer",
      tag1: "Contract",
      tag2: "Senior Level",
      pay: "$85/hr",
      location: "Cupertino, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
      companyName: "Microsoft",
      datePosted: "3 weeks ago",
      post: "Cyber Security Analyst",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: "$60/hr",
      location: "Redmond, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Tesla_T_symbol.svg",
      companyName: "Tesla",
      datePosted: "7 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: "$95/hr",
      location: "Austin, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
      companyName: "Spotify",
      datePosted: "1 month ago",
      post: "Backend Golang Developer",
      tag1: "Remote",
      tag2: "Mid Level",
      pay: "$70/hr",
      location: "Remote"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Adobe_Corporate_Logo.png",
      companyName: "Adobe",
      datePosted: "6 days ago",
      post: "UI Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: "$48/hr",
      location: "San Jose, USA"
    },
    {
      brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
      companyName: "IBM",
      datePosted: "9 weeks ago",
      post: "AI Research Intern",
      tag1: "Internship",
      tag2: "Entry Level",
      pay: "$30/hr",
      location: "Mumbai, India"
    }
  ];

  return (
    <div className='parent'>
      {jobs.map(function(e, idx){

        return <div key={idx}>
            <Card logo= {e.brandLogo} company={e.companyName} date={e.datePosted} post={e.post} tag1={e.tag1} tag2={e.tag2} pay={e.pay} location = {e.location} />
          </div> 
      })}
    </div>

  )
}

export default App