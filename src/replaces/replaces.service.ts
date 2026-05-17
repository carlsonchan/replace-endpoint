import { Injectable } from '@nestjs/common';
import { ReplaceState } from './interfaces/replaceState.interface';
import { ConfigService } from '@nestjs/config';
import { ReplaceResponseDto } from './dto/replaceResponse.dto';

@Injectable()
export class ReplacesService {
  constructor(private config: ConfigService) {}

  /**
   * This method is responsible for initiating the replacement process. It takes an input object and optional 'from' and 'to' strings (defaulting to 'dog' and 'cat' as per the requirement). It initializes a state object to keep track of the number of replacements and whether the process has been stopped due to reaching a predefined limit. The method then calls a recursive helper method to perform the actual replacement logic and returns a ReplaceResponseDto
   * @param obj JSON data to be processed
   * @param from string to be replaced, default is 'dog'
   * @param to string to replace with, default is 'cat'
   * @returns ReplaceResponseDto
   */
  replaceValues(
    obj: unknown,
    from: string = 'dog',
    to: string = 'cat',
  ): ReplaceResponseDto {
    const state: ReplaceState = {
      counter: 0,
      limit: this.config.get<number>('MAXIMUM_REPLACEMENT')!,
      stopped: false,
    };

    const result = this.replace(obj, from, to, state);

    return {
      result,
      replacements: state.counter,
      stopped: state.stopped,
    };
  }

  /**
   * This is a recursive helper method that performs the actual replacement logic. It checks the type of the input data and processes it accordingly. If the data is a string, it checks if it matches the 'from' string and replaces it with the 'to' string while updating the state. The method also respects the replacement limit defined in the state, stopping further replacements once the limit is reached.
   * @param data JSON data
   * @param from string to be replaced
   * @param to string to replace with
   * @param state information about the replacement process
   * @returns the updated data with replacements made
   */
  private replace(
    data: unknown,
    from: string,
    to: string,
    state: ReplaceState,
  ): unknown {
    if (state.stopped) {
      return data;
    }

    if (typeof data === 'string') {
      if (data === from) {
        state.counter++;
        if (state.counter >= state.limit) {
          state.stopped = true;
        }
        return to;
      }
      return data;
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.replace(item, from, to, state));
    }

    if (data !== null && typeof data === 'object') {
      const result: Record<string, unknown> = {};
      for (const key in data) {
        result[key] = this.replace(data[key], from, to, state);
      }
      return result;
    }
    
    return data;
  }
}
