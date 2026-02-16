import React from 'react';
import PropTypes from 'prop-types';

const Controls = ({ attacks, onAttack, disabled }) => {
    return (
        <div className="grid grid-cols-2 gap-4 w-full max-w-2xl mx-auto mt-8">
            {attacks.map((attack, index) => (
                <button
                    key={index}
                    onClick={() => onAttack(index)}
                    disabled={disabled} // Add cooldown logic later if needed
                    className={`
            p-4 rounded-xl font-bold text-lg transition-all duration-200
            ${disabled
                            ? 'opacity-50 cursor-not-allowed bg-gray-800 text-gray-500'
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/50 transform hover:-translate-y-1'
                        }
          `}
                >
                    {attack.name}
                    <div className="text-xs font-normal text-indigo-200 mt-1 uppercase tracking-wider">
                        DMG: {attack.damage}
                    </div>
                </button>
            ))}
        </div>
    );
};

Controls.propTypes = {
    attacks: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string,
        damage: PropTypes.number
    })).isRequired,
    onAttack: PropTypes.func.isRequired,
    disabled: PropTypes.bool
};

export default Controls;
