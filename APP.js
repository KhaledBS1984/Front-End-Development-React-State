import React, { Component } from 'react';
import { Container, Card, Button, Badge } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

class App extends Component {
  // 1. Initialize State inside the constructor
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Khaled Ben Salem",
        bio: "Senior Explorationist specializing in subsurface structural regional basin studies, fault seal analysis, and automated data processing architectures.",
        imgSrc: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
        profession: "Senior Exploration Geophysicist"
      },
      shows: true,
      timeSinceMounted: 0
    };
    
    // Timer variable placeholder to clear reference safely upon unmounting
    this.timerId = null;
  }

  // 2. Lifecycle Hook: Runs immediately after the component enters the DOM tree
  componentDidMount() {
    this.timerId = setInterval(() => {
      this.setState(prevState => ({
        timeSinceMounted: prevState.timeSinceMounted + 1
      }));
    }, 1000);
  }

  // 3. Lifecycle Hook: Runs right before the component is destroyed to prevent memory leaks
  componentWillUnmount() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  // 4. Custom Class Method: Toggles visibility metrics seamlessly
  toggleShowProfile = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, timeSinceMounted } = this.state;

    // Inline Style Profiles
    const dashboardLayout = {
      backgroundColor: '#f1f3f5',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    };

    const profileCardStyle = {
      width: '24rem',
      borderRadius: '20px',
      border: 'none',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    };

    return (
      <div style={dashboardLayout}>
        
        {/* Dynamic Timer Metric Badge */}
        <div className="mb-4 text-center">
          <Badge bg="dark" className="px-3 py-2 fs-6 shadow-sm">
            ⏱️ Session Active: {timeSinceMounted}s
          </Badge>
        </div>

        {/* Visibility Toggle Execution Interface Button */}
        <Button 
          variant={shows ? "danger" : "success"} 
          className="mb-4 px-4 py-2 rounded-pill font-weight-bold shadow-sm"
          onClick={this.toggleShowProfile}
        >
          {shows ? "Hide Profile Dashboard" : "Reveal Profile Dashboard"}
        </Button>

        {/* Conditional Component Node Injection based on State Rule */}
        {shows && (
          <Card style={profileCardStyle} className="text-center">
            <Card.Img 
              variant="top" 
              src={person.imgSrc} 
              style={{ height: '280px', objectFit: 'cover' }}
            />
            <Card.Body className="p-4">
              <Card.Title className="fw-bold text-dark fs-3 mb-1">
                {person.fullName}
              </Card.Title>
              <Card.Subtitle className="text-primary fw-medium mb-3">
                💼 {person.profession}
              </Card.Subtitle>
              <hr />
              <Card.Text className="text-secondary small lh-base">
                {person.bio}
              </Card.Text>
            </Card.Body>
          </Card>
        )}

      </div>
    );
  }
}

export default App;