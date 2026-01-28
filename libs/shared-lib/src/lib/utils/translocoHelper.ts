import {Injectable, Injector, inject} from '@angular/core';
import {
  DefaultTranspiler,
  Translation,
  TranslocoTranspiler,
  getFunctionArgs
} from '@ngneat/transloco';
import {ProfileService} from '../services/profile/profile.service';

@Injectable()
export class CustomTranspilerResolver implements TranslocoTranspiler {
  private defaultTranspiler = inject(DefaultTranspiler);
  private injector = inject(Injector);

  private get profileService() {
    return this.injector.get(ProfileService);
  }

  transpile(value: any, params: any, translation: Translation, key: string) {
    params = this.getParams(params);
    let functionTranspiler: string | null = null;
    let functionParams = value.replace(
      /\[\[\s*(\w+)\((.*)\)\s*]]/g,
      (match: any, functionName: any, args: any) => {
        try {
          this.injector.get(functionName);
          functionTranspiler = functionName;
          return getFunctionArgs(args);
        } catch (e: any) {
          let message = `There is an error in: '${value}'.
                    Check that the you used the right syntax in your translation and that the implementation of ${functionName} is correct.`;
          if (e.message.includes('NullInjectorError')) {
            message = `You are using the '${functionName}' function in your translation but no provider was found!`;
          }
          throw new Error(message);
        }
      }
    );

    if (
      functionTranspiler === 'MismatchCharacterResolver' &&
      functionParams.length > 0
    ) {
      const [
        conjunction,
        oneCharacterString,
        moreCharactersString,
        restOfString
      ] = getFunctionArgs(functionParams) as string[];

      if (Array.isArray(params?.character)) {
        const chars = params.character;
        switch (chars.length) {
          case 1:
            return this.defaultTranspiler.transpile(
              oneCharacterString + restOfString,
              {character: `"${chars[0]}"`},
              translation,
              key
            );
          default:
            if (chars.length > 1) {
              let charactersString: string = '';
              for (let i = 0; i < chars.length; i++) {
                if (i === 0) {
                  charactersString += `"${chars[i]}"`;
                } else if (i === chars.length - 1) {
                  charactersString += ` ${conjunction} "${
                    chars[chars.length - 1]
                  }"`;
                } else charactersString += `, "${chars[i]}"`;
              }

              return this.defaultTranspiler.transpile(
                moreCharactersString + restOfString,
                {characters: `${charactersString}`},
                translation,
                key
              );
            } else {
              return oneCharacterString + restOfString;
            }
        }
      } else {
        return this.defaultTranspiler.transpile(
          value,
          params,
          translation,
          key
        );
      }
    } else {
      return this.defaultTranspiler.transpile(value, params, translation, key);
    }
  }

  getParams(params: any) {
    const user = this.profileService.userProfile;
    // N.B list of predefined unique keys. The keys cannot be used on crowdin for other purposes.
    const defaultParams = {
      prefixProduct: `${user?.prefixProduct || ''}`
    };
    return {...params, ...defaultParams};
  }
}
