
import {
  ComposableMap,
  Geographies,
  Geography,
} from 'react-simple-maps';

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

const highlightedCountries = [
  'Nepal',
  'India',
  'United States of America',
  'United Kingdom',
  'Canada',
  'Australia',
];

function WorldMap() {
  return (
    <div className="world-map-container">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 125 }}
        width={800}
        height={400}
        style={{ width: '100%', height: 'auto' }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const isHighlighted = highlightedCountries.includes(
                geo.properties.name
              );

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isHighlighted ? '#299cdb' : '#e8edf5'}
                  stroke="#ffffff"
                  strokeWidth={0.7}
                  style={{
                    default: { outline: 'none' },
                    hover: {
                      fill: '#405189',
                      outline: 'none',
                    },
                    pressed: {
                      fill: '#405189',
                      outline: 'none',
                    },
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
}

export default WorldMap;
