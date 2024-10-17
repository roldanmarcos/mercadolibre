import './InputSelect.css' 
import chevronDown from '../../assets/icons/chevronDownIcon.svg'
import { useEffect, useState } from 'react';
import service from '../../service/Api';


const InputSelect = ({ value, onChange }) => {
  const [categories,setCategories] = useState([]);

  useEffect(() => {
      const fetchCategories = async () => {
          try {
              const data = await service.getCategories();
              setCategories(data)
          } catch (err) {
              setError(err.message);
          }
      };
      fetchCategories();
  }, []);

  const [showOptions, setShowOptions] = useState(false);
  const [selectedOption, setSelectedOption] = useState({ id: '', name: '' });

  const handleOptionClick = (category) => {
    setSelectedOption(category);
    onChange(category.id);
    setShowOptions(false); 
  };

  const toggleDropdown = () => {
    setShowOptions(!showOptions); 
  };


  return (
    <div className="InputSelect">
      <button className="dropdown-button" onClick={toggleDropdown}>
          <img src={chevronDown} alt="Seleccionar" className="chevronDown" /> 
      </button>
      <div className="input-container">
        <input
          className="input-with-dropdown"
          id="category"
          value={selectedOption.name || ''}
          readOnly
          placeholder="Seleccionar"
        />
        {showOptions && (
          <ul className="options-list">
            {categories.map((category) => (
                <li 
                    key={category.id} 
                    onClick={() => handleOptionClick(category)} 
                    className="dropdown-item">
                     {category.name}
              </li>
            ))}
          </ul>
        )}
      <div/>
    </div>
  );
};

export default InputSelect;

// import './InputSelect.css' 
// import chevronDown from '../../assets/icons/chevronDownIcon.svg'
// import { useEffect, useState } from 'react';
// import service from '../../service/Api';


// const InputSelect = ({ value, onChange }) => {
//   const [categories,setCategories] = useState([]);

//   useEffect(() => {
//       const fetchCategories = async () => {
//           try {
//               const data = await service.getCategories();
//               setCategories(data)
//           } catch (err) {
//               setError(err.message);
//           }
//       };
//       fetchCategories();
//   }, []);

//   const [showOptions, setShowOptions] = useState(false);
//   const [selectedOption, setSelectedOption] = useState({ id: '', name: '' });

//   const handleOptionClick = (category) => {
//     setSelectedOption(category);
//     onChange(category.id);
//     setShowOptions(false); 
//   };

//   const toggleDropdown = () => {
//     setShowOptions(!showOptions);
//   };


//   return (
//     <div className="InputSelect">
//       <button className="dropdown-button" onClick={toggleDropdown}>
//           <img src={chevronDown} alt="Seleccionar" className="chevronDown" /> 

//       </button>
//       <input
//         className="input-with-dropdown"
//         id="category"
//         value={selectedOption.name || ''}
//         readOnly
//         placeholder="Seleccionar"
//       />
//       {showOptions && (
//         <ul className="options-list">
//           {categories.map((category) => (
//               <li 
//                   key={category.id} 
//                   onClick={() => handleOptionClick(category)} 
//                   className="dropdown-item">
//                    {category.name}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default InputSelect;