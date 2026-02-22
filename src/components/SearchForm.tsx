import { useState } from 'react';
import './SearchForm.css';

interface SearchFormProps {
  onSearch: (mode: 'kana' | 'zip', query: string) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch }) => {
  const [kanaInput, setKanaInput] = useState('');
  const [zipInput, setZipInput] = useState('');
  const [kanaFocused, setKanaFocused] = useState(false);
  const [zipFocused, setZipFocused] = useState(false);

  const handleKanaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setKanaInput(value);
    setZipInput(''); // Clear zip when kana is entered
    if (value.length >= 2) {
      onSearch('kana', value);
    }
  };

  const handleZipChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Only digits
    if (value.length > 7) {
      value = value.slice(0, 7);
    }
    setZipInput(value);
    setKanaInput(''); // Clear kana when zip is entered
    if (value.length === 7) {
      onSearch('zip', value);
    }
  };

  const handleKanaClear = () => {
    setKanaInput('');
  };

  const handleZipClear = () => {
    setZipInput('');
  };

  return (
    <div className="search-form-card">
      {/* Kana Search Section */}
      <div className="search-input-group">
        <div className="search-input-header">
          <label htmlFor="kana-input" className="search-input-title">
            <span className="search-input-icon">📝</span>
            Kana Search
          </label>
          <p className="search-input-subtitle">Search by hiragana characters</p>
        </div>

        <div className={`search-input-field ${kanaFocused ? 'focused' : ''} ${kanaInput ? 'filled' : ''}`}>
          <input
            id="kana-input"
            type="text"
            value={kanaInput}
            onChange={handleKanaChange}
            onFocus={() => setKanaFocused(true)}
            onBlur={() => setKanaFocused(false)}
            placeholder="とみあざぶ"
            className="search-input-element"
            autoComplete="off"
          />
          {kanaInput && (
            <button
              onClick={handleKanaClear}
              className="search-input-clear"
              aria-label="Clear kana input"
              type="button"
            >
              ✕
            </button>
          )}
        </div>

        <div className="search-input-helper">
          <span className="helper-icon">ℹ</span>
          <span>Enter 2 or more characters (P+C+T). Example: とみあざぶ, おおかわら</span>
        </div>
      </div>

      {/* Divider */}
      <div className="search-divider-section">
        <div className="search-divider-line"></div>
        <span className="search-divider-text">OR</span>
      </div>

      {/* Postal Code Search Section */}
      <div className="search-input-group">
        <div className="search-input-header">
          <label htmlFor="zip-input" className="search-input-title">
            <span className="search-input-icon">🔢</span>
            Postal Code Search
          </label>
          <p className="search-input-subtitle">Search by 7-digit ZIP code</p>
        </div>

        <div className={`search-input-field ${zipFocused ? 'focused' : ''} ${zipInput ? 'filled' : ''}`}>
          <input
            id="zip-input"
            type="text"
            value={zipInput}
            onChange={handleZipChange}
            onFocus={() => setZipFocused(true)}
            onBlur={() => setZipFocused(false)}
            placeholder="0600003"
            className="search-input-element"
            maxLength={7}
            inputMode="numeric"
            autoComplete="off"
          />
          {zipInput && (
            <button
              onClick={handleZipClear}
              className="search-input-clear"
              aria-label="Clear zip input"
              type="button"
            >
              ✕
            </button>
          )}
          {zipInput && (
            <div className="search-input-progress">
              <div className="progress-bar" style={{ width: `${(zipInput.length / 7) * 100}%` }}></div>
            </div>
          )}
        </div>

        <div className="search-input-helper">
          {zipInput && zipInput.length < 7 ? (
            <>
              <span className="helper-icon">⏱</span>
              <span>{7 - zipInput.length} digit{7 - zipInput.length !== 1 ? 's' : ''} remaining</span>
            </>
          ) : (
            <>
              <span className="helper-icon">ℹ</span>
              <span>Exactly 7 digits. Leading zeros are preserved (e.g., 0600003)</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchForm;
