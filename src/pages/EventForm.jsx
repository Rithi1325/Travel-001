import React, { useState } from 'react';
import { useFormik } from 'formik';

const EventForm = () => {
  const [showFullItinerary, setShowFullItinerary] = useState(false);
  const [showItineraryAfterPayment, setShowItineraryAfterPayment] = useState(false);
  const [includeExtraDays, setIncludeExtraDays] = useState(false);
  const [settleToVendor, setSettleToVendor] = useState(false);
  const [collectPGCharges, setCollectPGCharges] = useState(false);

  const formik = useFormik({
    initialValues: {
      eventTitle: '',
      eventImage: null,
      eventCategory: '',
      groupType: 'public',
      bookingProcess: 'instant',
      startDate: '',
      endDate: '',
      location: '',
      googleMapLink: '',
      isOnline: false,
      description: '',
      itinerary: '',
      structuredItinerary: [{ time: '', dayDate: '', activityType: '', description: '' }],
      eventActions: [{ name: '', time: '', description: '', additionalCost: '', image: null }],
      accommodationOptions: {
        sharedRoom: { price: '', image: null },
        privateRoom: { price: '', image: null }
      },
      mealPlan: [{ dayDate: '', mealType: '', details: '' }],
      inclusions: '',
      exclusions: '',
      faqs: [{ question: '', answer: '' }],
      minParticipants: '',
      maxParticipants: '',
      participantTypes: [],
      genderPreference: [],
      bookingStartDate: '',
      bookingEndDate: '',
      visaProcess: {
        documentsRequired: '',
        assistanceFee: '',
        processingTime: ''
      },
      paymentOptions: [],
      socialLinks: {
        whatsapp1: '',
        whatsapp2: '',
        telegram1: '',
        telegram2: '',
        instagram: ''
      },
      additionalFields: [],
      tripTags: [],
      pricing: {
        accomodation: '',
        transport: '',
        visaRegFee: '',
        customField: '',
        commission: '',
        pgCharges: ''
      }
    },
    onSubmit: values => {
      console.log(values);
      // Handle form submission
    }
  });

  const addStructuredItinerary = () => {
    formik.setFieldValue('structuredItinerary', [
      ...formik.values.structuredItinerary,
      { time: '', dayDate: '', activityType: '', description: '' }
    ]);
  };

  const addEventAction = () => {
    formik.setFieldValue('eventActions', [
      ...formik.values.eventActions,
      { name: '', time: '', description: '', additionalCost: '', image: null }
    ]);
  };

  const addMealPlan = () => {
    formik.setFieldValue('mealPlan', [
      ...formik.values.mealPlan,
      { dayDate: '', mealType: '', details: '' }
    ]);
  };

  const addFAQ = () => {
    formik.setFieldValue('faqs', [
      ...formik.values.faqs,
      { question: '', answer: '' }
    ]);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">Create New Event</h1>
      
      <form onSubmit={formik.handleSubmit}>
        {/* Section 1: Event Title & Image */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">1. Event Title & Image</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Event Title*</label>
            <input
              type="text"
              name="eventTitle"
              onChange={formik.handleChange}
              value={formik.values.eventTitle}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Event Image*</label>
            <input
              type="file"
              name="eventImage"
              onChange={(e) => formik.setFieldValue('eventImage', e.currentTarget.files[0])}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        </div>

        {/* Section 2: Event Category */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">2. Event Category</h2>
          <div className="mb-4">
            <select
              name="eventCategory"
              onChange={formik.handleChange}
              value={formik.values.eventCategory}
              className="w-full p-2 border border-gray-300 rounded"
              required
            >
              <option value="">Select Category</option>
              <option value="adventure">Adventure</option>
              <option value="cultural">Cultural</option>
              <option value="leisure">Leisure</option>
              <option value="sports">Sports</option>
              <option value="business">Business</option>
            </select>
          </div>
        </div>

        {/* Section 3: Group Type */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">3. Group Type</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Select Group Type*</label>
            <div className="flex items-center mb-2">
              <input
                type="radio"
                name="groupType"
                value="public"
                checked={formik.values.groupType === 'public'}
                onChange={formik.handleChange}
                className="mr-2"
                required
              />
              <span>Public</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                name="groupType"
                value="private"
                checked={formik.values.groupType === 'private'}
                onChange={formik.handleChange}
                className="mr-2"
              />
              <span>Private</span>
            </div>
          </div>
        </div>

        {/* Section 4: Booking Process */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">4. Booking Process</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Select Booking Process*</label>
            <div className="flex items-center mb-2">
              <input
                type="radio"
                name="bookingProcess"
                value="instant"
                checked={formik.values.bookingProcess === 'instant'}
                onChange={formik.handleChange}
                className="mr-2"
                required
              />
              <span>Instant</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                name="bookingProcess"
                value="hostApproval"
                checked={formik.values.bookingProcess === 'hostApproval'}
                onChange={formik.handleChange}
                className="mr-2"
              />
              <span>Host Approval</span>
            </div>
          </div>
        </div>

        {/* Section 5: Event Date & Time */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">5. Event Date & Time</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Start Date*</label>
              <input
                type="date"
                name="startDate"
                onChange={formik.handleChange}
                value={formik.values.startDate}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">End Date*</label>
              <input
                type="date"
                name="endDate"
                onChange={formik.handleChange}
                value={formik.values.endDate}
                min={formik.values.startDate || new Date().toISOString().split('T')[0]}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Note: Add upcoming dates only when itinerary is same. All bookings will be enabled before 40 days of trip.
          </p>
        </div>

        {/* Section 6: Event Location */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">6. Event Location</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Place/Venue/Turf*</label>
            <input
              type="text"
              name="location"
              onChange={formik.handleChange}
              value={formik.values.location}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Google Map Link</label>
            <input
              type="url"
              name="googleMapLink"
              onChange={formik.handleChange}
              value={formik.values.googleMapLink}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              name="isOnline"
              onChange={formik.handleChange}
              checked={formik.values.isOnline}
              className="mr-2"
            />
            <span>Online Event</span>
          </div>
        </div>

        {/* Section 7: Event Description/Highlights */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">7. Event Description / Highlights</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Description*</label>
            <textarea
              name="description"
              onChange={formik.handleChange}
              value={formik.values.description}
              rows="5"
              className="w-full p-2 border border-gray-300 rounded"
              required
            ></textarea>
          </div>
        </div>

        {/* Section 8: Detailed Itinerary */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">8. Detailed Itinerary</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Free Text Itinerary*</label>
            <textarea
              name="itinerary"
              onChange={formik.handleChange}
              value={formik.values.itinerary}
              rows="5"
              className="w-full p-2 border border-gray-300 rounded"
              required
            ></textarea>
          </div>
          
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={showItineraryAfterPayment}
              onChange={() => setShowItineraryAfterPayment(!showItineraryAfterPayment)}
              className="mr-2"
            />
            <span>Show itinerary only after payment (by default shows fully)</span>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Structured Itinerary</label>
            {formik.values.structuredItinerary.map((item, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Time"
                  value={item.time}
                  onChange={(e) => {
                    const newItinerary = [...formik.values.structuredItinerary];
                    newItinerary[index].time = e.target.value;
                    formik.setFieldValue('structuredItinerary', newItinerary);
                  }}
                  className="p-2 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  placeholder="Day/Date"
                  value={item.dayDate}
                  onChange={(e) => {
                    const newItinerary = [...formik.values.structuredItinerary];
                    newItinerary[index].dayDate = e.target.value;
                    formik.setFieldValue('structuredItinerary', newItinerary);
                  }}
                  className="p-2 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  placeholder="Activity Type"
                  value={item.activityType}
                  onChange={(e) => {
                    const newItinerary = [...formik.values.structuredItinerary];
                    newItinerary[index].activityType = e.target.value;
                    formik.setFieldValue('structuredItinerary', newItinerary);
                  }}
                  className="p-2 border border-gray-300 rounded"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => {
                    const newItinerary = [...formik.values.structuredItinerary];
                    newItinerary[index].description = e.target.value;
                    formik.setFieldValue('structuredItinerary', newItinerary);
                  }}
                  className="p-2 border border-gray-300 rounded"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addStructuredItinerary}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add More
            </button>
          </div>
        </div>

        {/* Section 9: Event Action Items */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">9. Event Action Items</h2>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={includeExtraDays}
              onChange={() => setIncludeExtraDays(!includeExtraDays)}
              className="mr-2"
            />
            <span>Include extra days after trip (with additional cost)</span>
          </div>
          
          {formik.values.eventActions.map((action, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
              <input
                type="text"
                placeholder="Event Name"
                value={action.name}
                onChange={(e) => {
                  const newActions = [...formik.values.eventActions];
                  newActions[index].name = e.target.value;
                  formik.setFieldValue('eventActions', newActions);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Time"
                value={action.time}
                onChange={(e) => {
                  const newActions = [...formik.values.eventActions];
                  newActions[index].time = e.target.value;
                  formik.setFieldValue('eventActions', newActions);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Description"
                value={action.description}
                onChange={(e) => {
                  const newActions = [...formik.values.eventActions];
                  newActions[index].description = e.target.value;
                  formik.setFieldValue('eventActions', newActions);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="number"
                placeholder="Additional Cost"
                value={action.additionalCost}
                onChange={(e) => {
                  const newActions = [...formik.values.eventActions];
                  newActions[index].additionalCost = e.target.value;
                  formik.setFieldValue('eventActions', newActions);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="file"
                onChange={(e) => {
                  const newActions = [...formik.values.eventActions];
                  newActions[index].image = e.currentTarget.files[0];
                  formik.setFieldValue('eventActions', newActions);
                }}
                className="p-2 border border-gray-300 rounded"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addEventAction}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add Action Item
          </button>
        </div>

        {/* Section 10: Accommodation Options */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">10. Accommodation Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2">Shared Room</label>
              <input
                type="number"
                placeholder="Price"
                value={formik.values.accommodationOptions.sharedRoom.price}
                onChange={(e) => {
                  formik.setFieldValue('accommodationOptions.sharedRoom.price', e.target.value);
                }}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="file"
                onChange={(e) => {
                  formik.setFieldValue('accommodationOptions.sharedRoom.image', e.currentTarget.files[0]);
                }}
                className="w-full p-2 border border-gray-300 rounded mt-2"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Private Room</label>
              <input
                type="number"
                placeholder="Price"
                value={formik.values.accommodationOptions.privateRoom.price}
                onChange={(e) => {
                  formik.setFieldValue('accommodationOptions.privateRoom.price', e.target.value);
                }}
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="file"
                onChange={(e) => {
                  formik.setFieldValue('accommodationOptions.privateRoom.image', e.currentTarget.files[0]);
                }}
                className="w-full p-2 border border-gray-300 rounded mt-2"
              />
            </div>
          </div>
        </div>

        {/* Section 11: Meal Plan */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">11. Meal Plan</h2>
          {formik.values.mealPlan.map((meal, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <input
                type="text"
                placeholder="Day/Date (M/A/E/N)"
                value={meal.dayDate}
                onChange={(e) => {
                  const newMealPlan = [...formik.values.mealPlan];
                  newMealPlan[index].dayDate = e.target.value;
                  formik.setFieldValue('mealPlan', newMealPlan);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Meal Type"
                value={meal.mealType}
                onChange={(e) => {
                  const newMealPlan = [...formik.values.mealPlan];
                  newMealPlan[index].mealType = e.target.value;
                  formik.setFieldValue('mealPlan', newMealPlan);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                placeholder="Details"
                value={meal.details}
                onChange={(e) => {
                  const newMealPlan = [...formik.values.mealPlan];
                  newMealPlan[index].details = e.target.value;
                  formik.setFieldValue('mealPlan', newMealPlan);
                }}
                className="p-2 border border-gray-300 rounded"
              />
            </div>
          ))}
          <button
            type="button"
            onClick={addMealPlan}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add Meal Plan
          </button>
        </div>

        {/* Section 12: Inclusions & Exclusions */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">12. Inclusions & Exclusions</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Inclusions</label>
            <textarea
              name="inclusions"
              onChange={formik.handleChange}
              value={formik.values.inclusions}
              rows="3"
              className="w-full p-2 border border-gray-300 rounded"
            ></textarea>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Exclusions</label>
            <textarea
              name="exclusions"
              onChange={formik.handleChange}
              value={formik.values.exclusions}
              rows="3"
              className="w-full p-2 border border-gray-300 rounded"
            ></textarea>
          </div>
        </div>

        {/* Section 13: FAQ */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">13. FAQ</h2>
          {formik.values.faqs.map((faq, index) => (
            <div key={index} className="grid grid-cols-1 gap-4 mb-4">
              <input
                type="text"
                placeholder="Question"
                value={faq.question}
                onChange={(e) => {
                  const newFaqs = [...formik.values.faqs];
                  newFaqs[index].question = e.target.value;
                  formik.setFieldValue('faqs', newFaqs);
                }}
                className="p-2 border border-gray-300 rounded"
              />
              <textarea
                placeholder="Answer"
                value={faq.answer}
                onChange={(e) => {
                  const newFaqs = [...formik.values.faqs];
                  newFaqs[index].answer = e.target.value;
                  formik.setFieldValue('faqs', newFaqs);
                }}
                rows="2"
                className="p-2 border border-gray-300 rounded"
              ></textarea>
            </div>
          ))}
          <button
            type="button"
            onClick={addFAQ}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Add FAQ
          </button>
        </div>

        {/* Section 14: Participants */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">14. Participants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Minimum Participants*</label>
              <input
                type="number"
                name="minParticipants"
                onChange={formik.handleChange}
                value={formik.values.minParticipants}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Maximum Participants*</label>
              <input
                type="number"
                name="maxParticipants"
                onChange={formik.handleChange}
                value={formik.values.maxParticipants}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
            </div>
          </div>
        </div>

        {/* Section 15: Participants Type */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">15. Participants Type*</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Group', 'Family', 'Couples', 'Solo', 'Pets'].map(type => (
              <div key={type} className="flex items-center">
                <input
                  type="checkbox"
                  id={type.toLowerCase()}
                  name="participantTypes"
                  value={type.toLowerCase()}
                  onChange={(e) => {
                    const newTypes = [...formik.values.participantTypes];
                    if (e.target.checked) {
                      newTypes.push(e.target.value);
                    } else {
                      const index = newTypes.indexOf(e.target.value);
                      if (index > -1) {
                        newTypes.splice(index, 1);
                      }
                    }
                    formik.setFieldValue('participantTypes', newTypes);
                  }}
                  checked={formik.values.participantTypes.includes(type.toLowerCase())}
                  className="mr-2"
                />
                <label htmlFor={type.toLowerCase()}>{type}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Section 16: Gender Preference */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">16. Gender Preference*</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['Male', 'Female', 'Others'].map(gender => (
              <div key={gender} className="flex items-center">
                <input
                  type="checkbox"
                  id={gender.toLowerCase()}
                  name="genderPreference"
                  value={gender.toLowerCase()}
                  onChange={(e) => {
                    const newGenders = [...formik.values.genderPreference];
                    if (e.target.checked) {
                      newGenders.push(e.target.value);
                    } else {
                      const index = newGenders.indexOf(e.target.value);
                      if (index > -1) {
                        newGenders.splice(index, 1);
                      }
                    }
                    formik.setFieldValue('genderPreference', newGenders);
                  }}
                  checked={formik.values.genderPreference.includes(gender.toLowerCase())}
                  className="mr-2"
                />
                <label htmlFor={gender.toLowerCase()}>{gender}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Section 17: Booking Process Timelines */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">17. Booking Process Timelines</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Booking Start Date</label>
              <input
                type="date"
                name="bookingStartDate"
                onChange={formik.handleChange}
                value={formik.values.bookingStartDate}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Booking End Date</label>
              <input
                type="date"
                name="bookingEndDate"
                onChange={formik.handleChange}
                value={formik.values.bookingEndDate}
                min={formik.values.bookingStartDate}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          </div>
          <div className="flex items-center mt-4">
            <input
              type="checkbox"
              name="noTimelines"
              onChange={(e) => {
                if (e.target.checked) {
                  formik.setFieldValue('bookingStartDate', '');
                  formik.setFieldValue('bookingEndDate', '');
                }
              }}
              checked={!formik.values.bookingStartDate && !formik.values.bookingEndDate}
              className="mr-2"
            />
            <span>No Timelines - Can be booked on the go</span>
          </div>
        </div>

        {/* Section 18: Visa Process */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">18. Visa Process</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Documents Required</label>
            <textarea
              name="visaProcess.documentsRequired"
              onChange={(e) => {
                formik.setFieldValue('visaProcess.documentsRequired', e.target.value);
              }}
              value={formik.values.visaProcess.documentsRequired}
              rows="3"
              className="w-full p-2 border border-gray-300 rounded"
            ></textarea>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2">Processing Assistance Fee</label>
              <input
                type="number"
                name="visaProcess.assistanceFee"
                onChange={(e) => {
                  formik.setFieldValue('visaProcess.assistanceFee', e.target.value);
                }}
                value={formik.values.visaProcess.assistanceFee}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Processing Time</label>
              <input
                type="text"
                name="visaProcess.processingTime"
                onChange={(e) => {
                  formik.setFieldValue('visaProcess.processingTime', e.target.value);
                }}
                value={formik.values.visaProcess.processingTime}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          </div>
        </div>

        {/* Section 19: Payment Options */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">19. Payment Options*</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { value: 'fullPayment', label: 'Full Payment' },
              { value: 'partialPayment', label: 'Partial Payment' },
              { value: 'semiPartial', label: 'Semi Partial (Platform & Gateway fee and trip fee < ₹1000)' },
              { value: 'offlineCollection', label: 'Offline Collection (Platform & PG Charges)' }
            ].map(option => (
              <div key={option.value} className="flex items-center">
                <input
                  type="checkbox"
                  id={option.value}
                  name="paymentOptions"
                  value={option.value}
                  onChange={(e) => {
                    const newOptions = [...formik.values.paymentOptions];
                    if (e.target.checked) {
                      newOptions.push(e.target.value);
                    } else {
                      const index = newOptions.indexOf(e.target.value);
                      if (index > -1) {
                        newOptions.splice(index, 1);
                      }
                    }
                    formik.setFieldValue('paymentOptions', newOptions);
                  }}
                  checked={formik.values.paymentOptions.includes(option.value)}
                  className="mr-2"
                />
                <label htmlFor={option.value}>{option.label}</label>
              </div>
            ))}
          </div>
        </div>

        {/* Section 20: Social Group Links */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">20. Social Group Links</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">WhatsApp Group 1 (Enable only after payment)</label>
            <input
              type="url"
              name="socialLinks.whatsapp1"
              onChange={(e) => {
                formik.setFieldValue('socialLinks.whatsapp1', e.target.value);
              }}
              value={formik.values.socialLinks.whatsapp1}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">WhatsApp Group 2 (Visa processing)</label>
            <input
              type="url"
              name="socialLinks.whatsapp2"
              onChange={(e) => {
                formik.setFieldValue('socialLinks.whatsapp2', e.target.value);
              }}
              value={formik.values.socialLinks.whatsapp2}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Telegram Group 1</label>
            <input
              type="url"
              name="socialLinks.telegram1"
              onChange={(e) => {
                formik.setFieldValue('socialLinks.telegram1', e.target.value);
              }}
              value={formik.values.socialLinks.telegram1}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Telegram Group 2</label>
            <input
              type="url"
              name="socialLinks.telegram2"
              onChange={(e) => {
                formik.setFieldValue('socialLinks.telegram2', e.target.value);
              }}
              value={formik.values.socialLinks.telegram2}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Instagram Link (Past Trips)</label>
            <input
              type="url"
              name="socialLinks.instagram"
              onChange={(e) => {
                formik.setFieldValue('socialLinks.instagram', e.target.value);
              }}
              value={formik.values.socialLinks.instagram}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
        </div>

        {/* Section 21: Additional Fields */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">21. Additional Fields</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Add custom fields to collect traveler information</label>
            {formik.values.additionalFields.map((field, index) => (
              <div key={index} className="flex items-center mb-2">
                <input
                  type="text"
                  placeholder="Field Name"
                  value={field}
                  onChange={(e) => {
                    const newFields = [...formik.values.additionalFields];
                    newFields[index] = e.target.value;
                    formik.setFieldValue('additionalFields', newFields);
                  }}
                  className="p-2 border border-gray-300 rounded flex-grow"
                />
                <button
                  type="button"
                  onClick={() => {
                    const newFields = [...formik.values.additionalFields];
                    newFields.splice(index, 1);
                    formik.setFieldValue('additionalFields', newFields);
                  }}
                  className="ml-2 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                formik.setFieldValue('additionalFields', [...formik.values.additionalFields, '']);
              }}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Add Field
            </button>
          </div>
        </div>

        {/* Section 22: Trip Tags */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">22. Trip Tags*</h2>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Add tags separated by commas</label>
            <input
              type="text"
              name="tripTags"
              onChange={(e) => {
                formik.setFieldValue('tripTags', e.target.value.split(',').map(tag => tag.trim()));
              }}
              value={formik.values.tripTags.join(', ')}
              className="w-full p-2 border border-gray-300 rounded"
              required
            />
          </div>
        </div>

        {/* Section 23: Pricing Calculation */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">23. Pricing Calculation*</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-2">Accommodation</label>
              <input
                type="number"
                name="pricing.accomodation"
                onChange={(e) => {
                  formik.setFieldValue('pricing.accomodation', e.target.value);
                }}
                value={formik.values.pricing.accomodation}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Transport</label>
              <input
                type="number"
                name="pricing.transport"
                onChange={(e) => {
                  formik.setFieldValue('pricing.transport', e.target.value);
                }}
                value={formik.values.pricing.transport}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Visa Registration Fee</label>
              <input
                type="number"
                name="pricing.visaRegFee"
                onChange={(e) => {
                  formik.setFieldValue('pricing.visaRegFee', e.target.value);
                }}
                value={formik.values.pricing.visaRegFee}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Custom Field</label>
              <input
                type="number"
                name="pricing.customField"
                onChange={(e) => {
                  formik.setFieldValue('pricing.customField', e.target.value);
                }}
                value={formik.values.pricing.customField}
                className="w-full p-2 border border-gray-300 rounded"
              />
            </div>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={settleToVendor}
              onChange={() => setSettleToVendor(!settleToVendor)}
              className="mr-2"
            />
            <span>Settle to vendor</span>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={collectPGCharges}
              onChange={() => setCollectPGCharges(!collectPGCharges)}
              className="mr-2"
            />
            <span>Collect PG charges (Settlement charges) from customer</span>
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Platform Commission (%)</label>
            <input
              type="number"
              name="pricing.commission"
              onChange={(e) => {
                formik.setFieldValue('pricing.commission', e.target.value);
              }}
              value={formik.values.pricing.commission}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">PG Charges (%)</label>
            <input
              type="number"
              name="pricing.pgCharges"
              onChange={(e) => {
                formik.setFieldValue('pricing.pgCharges', e.target.value);
              }}
              value={formik.values.pricing.pgCharges}
              className="w-full p-2 border border-gray-300 rounded"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Create Event
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;