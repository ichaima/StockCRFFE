import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import './LoginHistory.css';

function LoginHistory() {
  const [loginHistory, setLoginHistory] = useState([]);
  const [date, setDate] = useState('');
  const [noData, setNoData] = useState(false); 

  const fetchLoginHistory = useCallback(async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/login-history/?date=${date}`);
      console.log(response.data);
      if (response.data.length === 0) {
        setNoData(true);
      } else {
        setNoData(false);
        setLoginHistory(response.data);
      }
    } catch (error) {
      console.error('Error fetching login history:', error);
    }
  }, [date]);

  useEffect(() => {
    fetchLoginHistory();
  }, [fetchLoginHistory]);

  return (
    <div className="login-history-container">
      <h2 className="login-history-title">Historique des Connexions</h2>
      <input
        type="date"
        className="date-input"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      {noData ? (
        <p className="no-data-message">Aucune donnée disponible pour cette date.</p>
      ) : (
        <div className="table-container">
          <table className="login-history-table">
            <thead>
              <tr>
                <th>CIN</th>
                <th>Login Time</th>
              </tr>
            </thead>
            <tbody>
              {loginHistory.map((entry, index) => (
                <tr key={index}>
                  <td>{entry.cin}</td>
                  <td>{new Date(entry.login_time).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default LoginHistory;
