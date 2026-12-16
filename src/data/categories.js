export const categories = {
  family: { label: '家庭温情', color: '#B98A3E', soft: '#FBF0D7' },
  summer: { label: '暑假日常', color: '#D08F62', soft: '#F9E8DA' },
  school: { label: '幼儿园与开学', color: '#5B84A8', soft: '#E8F1F8' },
  friendship: { label: '友情故事', color: '#C77B8B', soft: '#FBE9EC' },
  growth: { label: '成长挑战', color: '#6F8A63', soft: '#EDF2E8' },
  imagination: { label: '奇思妙想', color: '#8B74A8', soft: '#F1EAF7' },
  emotion: { label: '情绪花园', color: '#A97B48', soft: '#F8EEDF' },
  season: { label: '季节节气', color: '#4F8B80', soft: '#E8F2EF' },
  culture: { label: '传统文化', color: '#4A6FA5', soft: '#E8EFF7' },
  pets: { label: '豆豆与动物', color: '#A0715E', soft: '#F5EBE4' }
};

export const categoryList = Object.entries(categories).map(([key, value]) => ({
  key,
  ...value
}));
