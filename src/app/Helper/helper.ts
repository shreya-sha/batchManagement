function searchInArray(dataArray:any, searchText:string) {
    debugger;
  if (!searchText) return dataArray;

  const text = searchText.toString().toLowerCase();

  return dataArray.filter((item:any) => {
    if (typeof item === 'object' && item !== null) {
      return Object.values(item)
        .join(' ')
        .toLowerCase()
        .includes(text);
    }
    return item.toString().toLowerCase().includes(text);
  });
}
export {searchInArray};
