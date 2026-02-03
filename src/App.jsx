import React, { Component } from 'react'
import './App.css'
import { APIURL, callApi } from './lib.js'

export default class App extends Component {

  constructor() {
    super();
    this.state = {
      data: [],
      showpopup: false,
      userdata: null
    };

    this.getData = this.getData.bind(this);
    this.showUserInfo = this.showUserInfo.bind(this);
    this.closeUserInfo = this.closeUserInfo.bind(this);
  }

  componentDidMount() {
    callApi("GET", APIURL, "", this.getData);
  }

  getData(res) {
    this.setState({ data: res });
  }

  showUserInfo(user) {
    this.setState({
      showpopup: true,
      userdata: user
    });
  }

  closeUserInfo() {
    this.setState({
      showpopup: false,
      userdata: null
    });
  }

  render() {
    const { data, showpopup, userdata } = this.state;

    return (
      <div className='app'>
        <div className='header'>
          Example for APIs, Fetch function & Conditional Rendering
        </div>

        <div className='section'>
          <h1>Welcome</h1>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {data.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>

                  {/* CLICK ON NAME */}
                  <td
                    style={{ color: 'blue', cursor: 'pointer' }}
                    onClick={() => this.showUserInfo(user)}
                  >
                    {user.name}
                  </td>

                  <td>{user.username}</td>
                  <td>{user.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className='footer'>
          Copyright @ 2026. All rights reserved - G. Bhagyasai, KL University
        </div>

        {/* POPUP */}
        {showpopup && userdata && (
          <div className='overlay'>
            <div className='popup'>
              <div className='popupHeader'>
                <button onClick={this.closeUserInfo}>X</button>
              </div>

              <div className='popupSection'>
                <p><b>ID:</b> {userdata.id}</p>
                <p><b>Name:</b> {userdata.name}</p>
                <p><b>Username:</b> {userdata.username}</p>
                <p><b>Email:</b> {userdata.email}</p>
                <p>
                  <b>Address:</b>
                  {userdata.address.street},
                  {userdata.address.city} - {userdata.address.zipcode}
                </p>
                <p><b>Phone:</b> {userdata.phone}</p>
                <p><b>Website:</b> {userdata.website}</p>
                <p>
                  <b>Company:</b><br />
                  {userdata.company.name}<br />
                  {userdata.company.bs}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    )
  }
}