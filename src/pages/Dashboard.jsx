import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiCalendar, FiDollarSign, FiUsers, FiMapPin, FiPlus, FiEye, FiTag } from "react-icons/fi";

function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({
    totalTrips: 0,
    totalBookings: 0,
    upcomingTrips: 0,
    totalRevenue: 0
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0).replace('₹', '₹ ');
  };

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setIsLoading(true);
        const savedTrips = JSON.parse(localStorage.getItem('publishedTrips')) || [];
        
        const sortedTrips = savedTrips.sort((a, b) => 
          new Date(b.publishedDate) - new Date(a.publishedDate)
        );
        
        setTrips(sortedTrips);
        
        const now = new Date();
        setStats({
          totalTrips: sortedTrips.length,
          totalBookings: sortedTrips.reduce((sum, trip) => sum + (trip.bookings || 0), 0),
          upcomingTrips: sortedTrips.filter(trip => 
            trip.tripStartDate && new Date(trip.tripStartDate) > now
          ).length,
          totalRevenue: sortedTrips.reduce((sum, trip) => 
            sum + ((trip.bookings || 0) * (trip.basePrice || 0)), 0)
        });

        if (location.state?.tripPublished) {
          setShowSuccess(true);
          window.history.replaceState({}, document.title);
          setTimeout(() => setShowSuccess(false), 5000);
        }
      } catch (err) {
        setError('Failed to load trip data. Please try refreshing the page.');
        console.error('Error loading trips:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTrips();
  }, [location.state]);

  const handleViewTrip = (tripId) => {
    navigate(`/trip/${tripId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <button
            onClick={() => navigate('/create-trip')}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors w-full sm:w-auto justify-center"
          >
            <FiPlus className="h-5 w-5" />
            Create Trip
          </button>
        </div>
        
        {/* Success Message */}
        {showSuccess && (
          <div className="mb-6 p-4 bg-green-100 border-l-4 border-green-500 rounded">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">
                  <span className="font-medium">Success!</span> Your trip has been published successfully.
                </p>
              </div>
            </div>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
          </div>
        ) : error ? (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 rounded-lg bg-indigo-50 text-indigo-600">
                    <FiMapPin className="h-5 sm:h-6 w-5 sm:w-6" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Total Trips</p>
                    <p className="text-xl sm:text-2xl font-semibold text-gray-900">{stats.totalTrips}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 rounded-lg bg-green-50 text-green-600">
                    <FiUsers className="h-5 sm:h-6 w-5 sm:w-6" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Total Bookings</p>
                    <p className="text-xl sm:text-2xl font-semibold text-gray-900">{stats.totalBookings}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 rounded-lg bg-blue-50 text-blue-600">
                    <FiCalendar className="h-5 sm:h-6 w-5 sm:w-6" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Upcoming Trips</p>
                    <p className="text-xl sm:text-2xl font-semibold text-gray-900">{stats.upcomingTrips}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="p-2 sm:p-3 rounded-lg bg-purple-50 text-purple-600">
                    <FiDollarSign className="h-5 sm:h-6 w-5 sm:w-6" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-medium text-gray-500">Total Revenue</p>
                    <p className="text-xl sm:text-2xl font-semibold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Recent Trips Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100">
                <h2 className="text-lg font-semibold text-gray-900">Your Published Trips</h2>
              </div>
              
              {trips.length > 0 ? (
                <div className="divide-y divide-gray-100">
                  {trips.map((trip) => (
                    <div 
                      key={trip.id} 
                      className="p-4 sm:p-6 hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => handleViewTrip(trip.id)}
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                            <h3 className="text-base sm:text-lg font-medium text-gray-900 hover:text-indigo-600 transition-colors">
                              {trip.tripTitle || "Untitled Trip"}
                            </h3>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              trip.groupType === 'public' ? 'bg-green-100 text-green-800' :
                              trip.groupType === 'private' ? 'bg-blue-100 text-blue-800' :
                              'bg-purple-100 text-purple-800'
                            } self-start sm:self-auto`}>
                              {trip.groupType?.charAt(0).toUpperCase() + trip.groupType?.slice(1) || 'Public'}
                            </span>
                          </div>
                          
                          <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2 sm:gap-4 text-sm text-gray-500">
                            <div className="flex items-center gap-1">
                              <FiCalendar className="h-4 w-4" />
                              <span>
                                {trip.tripStartDate ? new Date(trip.tripStartDate).toLocaleDateString() : "No date"} - 
                                {trip.tripEndDate ? new Date(trip.tripEndDate).toLocaleDateString() : "No date"}
                              </span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FiDollarSign className="h-4 w-4" />
                              <span>{formatCurrency(trip.basePrice)} per person</span>
                            </div>
                          </div>
                          
                          {trip.description && (
                            <p className="mt-2 text-gray-600 text-sm line-clamp-2">{trip.description}</p>
                          )}
                          
                          {trip.tripTags && trip.tripTags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                              {trip.tripTags.map((tag, i) => (
                                <span key={i} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                  <FiTag className="mr-1 h-3 w-3" />
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        
                        <div className="flex flex-col items-start sm:items-end gap-2">
                          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-normal">
                            <div className="text-center">
                              <p className="text-xs sm:text-sm font-medium text-gray-500">Bookings</p>
                              <p className="text-base sm:text-lg font-semibold text-indigo-600">{trip.bookings || 0}</p>
                            </div>
                            <div className="text-center">
                              <p className="text-xs sm:text-sm font-medium text-gray-500">Revenue</p>
                              <p className="text-base sm:text-lg font-semibold text-gray-900">
                                {formatCurrency((trip.bookings || 0) * (trip.basePrice || 0))}
                              </p>
                            </div>
                          </div>
                          
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleViewTrip(trip.id);
                            }}
                            className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors mt-2 sm:mt-0"
                          >
                            <FiEye className="h-4 w-4" />
                            View Trip
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 sm:p-12 text-center">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-lg font-medium text-gray-900">No trips published</h3>
                  <p className="mt-1 text-sm sm:text-base text-gray-500">Get started by creating your first trip.</p>
                  <div className="mt-6">
                    <button
                      onClick={() => navigate('/create-trip')}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <FiPlus className="-ml-1 h-5 w-5" />
                      New Trip
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Dashboard;