import XLSX from 'xlsx';
import { mapRowToProduct, ProductRow } from '../utils/parseHelpers';

class ImportService {
  parseBuffer(buffer: Buffer | ArrayBuffer): ProductRow[] {
    const workbook = XLSX.read(buffer, {
      type: 'buffer',
      raw: false,
      cellDates: true,
    });

    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      return [];
    }

    const sheet = workbook.Sheets[sheetName];
    if (!sheet) {
      return [];
    }

    const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
      defval: null,
      blankrows: false,
    });

    return rows.map(mapRowToProduct).filter((product) => product.product_id);
  }
}

export default new ImportService();
