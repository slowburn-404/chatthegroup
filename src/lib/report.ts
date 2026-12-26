/** Figures published in the group's sustainability disclosures for the 2024–25 financial year. */
export const reportYear = '2024–25';

export const reportColumns = ['Sugar', 'Distillers', 'Paper', 'Fertilizers'];

export const performance = [
	{
		label: 'Production',
		values: [
			'108,171 t sugar',
			'23,492,951 L ethanol',
			'36,000 t pulp, plus bags',
			'133,143 t fertilizer'
		]
	},
	{ label: 'People employed', values: ['585', '74', '441', '115'] },
	{ label: 'Deaths at work', values: ['0', '0', '0', '0'] },
	{ label: 'Renewable electricity', values: ['100%', '100%', '100%', '100%'] },
	{
		label: 'Electricity used (kWh)',
		values: ['55,757,000', '9,801,126', '15,722,101', '1,872,000']
	},
	{ label: 'Scope 1 emissions (t CO₂e)', values: ['30.01', 'about 100', '925', '5,009'] },
	{ label: 'Scope 2 emissions (t CO₂e)', values: ['0', '0', '0', '0'] },
	{ label: 'Water taken (m³)', values: ['240,000', '274,719', '222,700', '18,720'] },
	{ label: 'Regulatory penalties', values: ['0', '0', '0', '0'] },
	{ label: 'Confirmed discrimination cases', values: ['0', '0', '0', '0'] }
];

export const footprints = [
	{ product: 'Brown sugar', value: '60.8 kg', unit: 'CO₂e for each tonne' },
	{ product: 'Fertilizer', value: '51.65 kg', unit: 'CO₂e for each tonne' },
	{ product: 'Ethanol', value: '0.398 kg', unit: 'CO₂e for each litre' }
];

export const materials = [
	{
		material: 'Bagasse',
		from: 'Sugar mill',
		to: 'All four companies',
		becomes: 'Electricity and steam'
	},
	{ material: 'Bagasse', from: 'Sugar mill', to: 'Paper plant', becomes: 'Pulp and paper' },
	{ material: 'Molasses', from: 'Sugar mill', to: 'Distillery', becomes: 'Ethanol' },
	{
		material: 'Press mud and boiler ash',
		from: 'Sugar mill',
		to: 'Fertilizer plant',
		becomes: 'Fertilizer'
	},
	{ material: 'Vinasse', from: 'Distillery', to: 'Fertilizer plant', becomes: 'Fertilizer' },
	{
		material: 'Paper and plastic bags',
		from: 'Paper plant',
		to: 'Sugar mill and fertilizer plant',
		becomes: 'Packaging for sugar and fertilizer'
	}
];
