import {Injectable} from "@nestjs/common";

@Injectable()
export default class DataTypeUtils {
    deepBigIntToString(obj: any): any {
        if (typeof obj === 'bigint') {
            return obj.toString();
        }
        if(obj instanceof Date){
            return obj.toISOString()
        }
        if (Array.isArray(obj)) {
            return obj.map(this.deepBigIntToString);
        }

        if (obj && typeof obj === 'object') {
            return Object.fromEntries(
                Object.entries(obj).map(([key, value]) => [key, this.deepBigIntToString(value)])
            );
        }

        return obj;
    }


}