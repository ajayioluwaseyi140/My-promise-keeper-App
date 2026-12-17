
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model UserToken
 * 
 */
export type UserToken = $Result.DefaultSelection<Prisma.$UserTokenPayload>
/**
 * Model Profile
 * 
 */
export type Profile = $Result.DefaultSelection<Prisma.$ProfilePayload>
/**
 * Model Category
 * 
 */
export type Category = $Result.DefaultSelection<Prisma.$CategoryPayload>
/**
 * Model Promise
 * 
 */
export type Promise = $Result.DefaultSelection<Prisma.$PromisePayload>
/**
 * Model PromiseOccurrence
 * 
 */
export type PromiseOccurrence = $Result.DefaultSelection<Prisma.$PromiseOccurrencePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const PromiseStatus: {
  PENDING: 'PENDING',
  IN_PROGRESS: 'IN_PROGRESS',
  FULFILLED: 'FULFILLED',
  MISSED: 'MISSED',
  CANCELLED: 'CANCELLED'
};

export type PromiseStatus = (typeof PromiseStatus)[keyof typeof PromiseStatus]


export const PromisePriority: {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH'
};

export type PromisePriority = (typeof PromisePriority)[keyof typeof PromisePriority]


export const PromiseType: {
  ONE_TIME: 'ONE_TIME',
  CONTINUOUS: 'CONTINUOUS'
};

export type PromiseType = (typeof PromiseType)[keyof typeof PromiseType]


export const RecurrenceFrequency: {
  DAILY: 'DAILY',
  WEEKLY: 'WEEKLY',
  MONTHLY: 'MONTHLY'
};

export type RecurrenceFrequency = (typeof RecurrenceFrequency)[keyof typeof RecurrenceFrequency]

}

export type PromiseStatus = $Enums.PromiseStatus

export const PromiseStatus: typeof $Enums.PromiseStatus

export type PromisePriority = $Enums.PromisePriority

export const PromisePriority: typeof $Enums.PromisePriority

export type PromiseType = $Enums.PromiseType

export const PromiseType: typeof $Enums.PromiseType

export type RecurrenceFrequency = $Enums.RecurrenceFrequency

export const RecurrenceFrequency: typeof $Enums.RecurrenceFrequency

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.userToken`: Exposes CRUD operations for the **UserToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserTokens
    * const userTokens = await prisma.userToken.findMany()
    * ```
    */
  get userToken(): Prisma.UserTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.profile`: Exposes CRUD operations for the **Profile** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Profiles
    * const profiles = await prisma.profile.findMany()
    * ```
    */
  get profile(): Prisma.ProfileDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.category`: Exposes CRUD operations for the **Category** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Categories
    * const categories = await prisma.category.findMany()
    * ```
    */
  get category(): Prisma.CategoryDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.promise`: Exposes CRUD operations for the **Promise** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Promises
    * const promises = await prisma.promise.findMany()
    * ```
    */
  get promise(): Prisma.PromiseDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.promiseOccurrence`: Exposes CRUD operations for the **PromiseOccurrence** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PromiseOccurrences
    * const promiseOccurrences = await prisma.promiseOccurrence.findMany()
    * ```
    */
  get promiseOccurrence(): Prisma.PromiseOccurrenceDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    UserToken: 'UserToken',
    Profile: 'Profile',
    Category: 'Category',
    Promise: 'Promise',
    PromiseOccurrence: 'PromiseOccurrence'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "userToken" | "profile" | "category" | "promise" | "promiseOccurrence"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      UserToken: {
        payload: Prisma.$UserTokenPayload<ExtArgs>
        fields: Prisma.UserTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          findFirst: {
            args: Prisma.UserTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          findMany: {
            args: Prisma.UserTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>[]
          }
          create: {
            args: Prisma.UserTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          createMany: {
            args: Prisma.UserTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>[]
          }
          delete: {
            args: Prisma.UserTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          update: {
            args: Prisma.UserTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          deleteMany: {
            args: Prisma.UserTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>[]
          }
          upsert: {
            args: Prisma.UserTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserTokenPayload>
          }
          aggregate: {
            args: Prisma.UserTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserToken>
          }
          groupBy: {
            args: Prisma.UserTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserTokenCountArgs<ExtArgs>
            result: $Utils.Optional<UserTokenCountAggregateOutputType> | number
          }
        }
      }
      Profile: {
        payload: Prisma.$ProfilePayload<ExtArgs>
        fields: Prisma.ProfileFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProfileFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProfileFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          findFirst: {
            args: Prisma.ProfileFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProfileFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          findMany: {
            args: Prisma.ProfileFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          create: {
            args: Prisma.ProfileCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          createMany: {
            args: Prisma.ProfileCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProfileCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          delete: {
            args: Prisma.ProfileDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          update: {
            args: Prisma.ProfileUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          deleteMany: {
            args: Prisma.ProfileDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProfileUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProfileUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>[]
          }
          upsert: {
            args: Prisma.ProfileUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProfilePayload>
          }
          aggregate: {
            args: Prisma.ProfileAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProfile>
          }
          groupBy: {
            args: Prisma.ProfileGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProfileGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProfileCountArgs<ExtArgs>
            result: $Utils.Optional<ProfileCountAggregateOutputType> | number
          }
        }
      }
      Category: {
        payload: Prisma.$CategoryPayload<ExtArgs>
        fields: Prisma.CategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findFirst: {
            args: Prisma.CategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findMany: {
            args: Prisma.CategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          create: {
            args: Prisma.CategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          createMany: {
            args: Prisma.CategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          delete: {
            args: Prisma.CategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          update: {
            args: Prisma.CategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          deleteMany: {
            args: Prisma.CategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CategoryUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          upsert: {
            args: Prisma.CategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          aggregate: {
            args: Prisma.CategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategory>
          }
          groupBy: {
            args: Prisma.CategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategoryCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryCountAggregateOutputType> | number
          }
        }
      }
      Promise: {
        payload: Prisma.$PromisePayload<ExtArgs>
        fields: Prisma.PromiseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromiseFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromiseFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          findFirst: {
            args: Prisma.PromiseFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromiseFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          findMany: {
            args: Prisma.PromiseFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>[]
          }
          create: {
            args: Prisma.PromiseCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          createMany: {
            args: Prisma.PromiseCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PromiseCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>[]
          }
          delete: {
            args: Prisma.PromiseDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          update: {
            args: Prisma.PromiseUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          deleteMany: {
            args: Prisma.PromiseDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromiseUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PromiseUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>[]
          }
          upsert: {
            args: Prisma.PromiseUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromisePayload>
          }
          aggregate: {
            args: Prisma.PromiseAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromise>
          }
          groupBy: {
            args: Prisma.PromiseGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromiseGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromiseCountArgs<ExtArgs>
            result: $Utils.Optional<PromiseCountAggregateOutputType> | number
          }
        }
      }
      PromiseOccurrence: {
        payload: Prisma.$PromiseOccurrencePayload<ExtArgs>
        fields: Prisma.PromiseOccurrenceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PromiseOccurrenceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PromiseOccurrenceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          findFirst: {
            args: Prisma.PromiseOccurrenceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PromiseOccurrenceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          findMany: {
            args: Prisma.PromiseOccurrenceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>[]
          }
          create: {
            args: Prisma.PromiseOccurrenceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          createMany: {
            args: Prisma.PromiseOccurrenceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PromiseOccurrenceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>[]
          }
          delete: {
            args: Prisma.PromiseOccurrenceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          update: {
            args: Prisma.PromiseOccurrenceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          deleteMany: {
            args: Prisma.PromiseOccurrenceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PromiseOccurrenceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PromiseOccurrenceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>[]
          }
          upsert: {
            args: Prisma.PromiseOccurrenceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PromiseOccurrencePayload>
          }
          aggregate: {
            args: Prisma.PromiseOccurrenceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePromiseOccurrence>
          }
          groupBy: {
            args: Prisma.PromiseOccurrenceGroupByArgs<ExtArgs>
            result: $Utils.Optional<PromiseOccurrenceGroupByOutputType>[]
          }
          count: {
            args: Prisma.PromiseOccurrenceCountArgs<ExtArgs>
            result: $Utils.Optional<PromiseOccurrenceCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    userToken?: UserTokenOmit
    profile?: ProfileOmit
    category?: CategoryOmit
    promise?: PromiseOmit
    promiseOccurrence?: PromiseOccurrenceOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    promises: number
    userTokens: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promises?: boolean | UserCountOutputTypeCountPromisesArgs
    userTokens?: boolean | UserCountOutputTypeCountUserTokensArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountPromisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromiseWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountUserTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserTokenWhereInput
  }


  /**
   * Count Type CategoryCountOutputType
   */

  export type CategoryCountOutputType = {
    promises: number
  }

  export type CategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promises?: boolean | CategoryCountOutputTypeCountPromisesArgs
  }

  // Custom InputTypes
  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryCountOutputType
     */
    select?: CategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountPromisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromiseWhereInput
  }


  /**
   * Count Type PromiseCountOutputType
   */

  export type PromiseCountOutputType = {
    occurrences: number
  }

  export type PromiseCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    occurrences?: boolean | PromiseCountOutputTypeCountOccurrencesArgs
  }

  // Custom InputTypes
  /**
   * PromiseCountOutputType without action
   */
  export type PromiseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseCountOutputType
     */
    select?: PromiseCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PromiseCountOutputType without action
   */
  export type PromiseCountOutputTypeCountOccurrencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromiseOccurrenceWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    isAdmin: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    name: string | null
    email: string | null
    password: string | null
    isAdmin: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    isAdmin: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    isAdmin?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    isAdmin?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    isAdmin?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    name: string | null
    email: string
    password: string | null
    isAdmin: boolean
    createdAt: Date
    updatedAt: Date | null
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    isAdmin?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    profile?: boolean | User$profileArgs<ExtArgs>
    promises?: boolean | User$promisesArgs<ExtArgs>
    userTokens?: boolean | User$userTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    isAdmin?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    isAdmin?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    isAdmin?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "password" | "isAdmin" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    profile?: boolean | User$profileArgs<ExtArgs>
    promises?: boolean | User$promisesArgs<ExtArgs>
    userTokens?: boolean | User$userTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      profile: Prisma.$ProfilePayload<ExtArgs> | null
      promises: Prisma.$PromisePayload<ExtArgs>[]
      userTokens: Prisma.$UserTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string | null
      email: string
      password: string | null
      isAdmin: boolean
      createdAt: Date
      updatedAt: Date | null
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    profile<T extends User$profileArgs<ExtArgs> = {}>(args?: Subset<T, User$profileArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    promises<T extends User$promisesArgs<ExtArgs> = {}>(args?: Subset<T, User$promisesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    userTokens<T extends User$userTokensArgs<ExtArgs> = {}>(args?: Subset<T, User$userTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly isAdmin: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.profile
   */
  export type User$profileArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    where?: ProfileWhereInput
  }

  /**
   * User.promises
   */
  export type User$promisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    where?: PromiseWhereInput
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    cursor?: PromiseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PromiseScalarFieldEnum | PromiseScalarFieldEnum[]
  }

  /**
   * User.userTokens
   */
  export type User$userTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    where?: UserTokenWhereInput
    orderBy?: UserTokenOrderByWithRelationInput | UserTokenOrderByWithRelationInput[]
    cursor?: UserTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserTokenScalarFieldEnum | UserTokenScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model UserToken
   */

  export type AggregateUserToken = {
    _count: UserTokenCountAggregateOutputType | null
    _avg: UserTokenAvgAggregateOutputType | null
    _sum: UserTokenSumAggregateOutputType | null
    _min: UserTokenMinAggregateOutputType | null
    _max: UserTokenMaxAggregateOutputType | null
  }

  export type UserTokenAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type UserTokenSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type UserTokenMinAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
    expiresAt: Date | null
    updatedAt: Date | null
  }

  export type UserTokenMaxAggregateOutputType = {
    id: number | null
    token: string | null
    userId: number | null
    createdAt: Date | null
    expiresAt: Date | null
    updatedAt: Date | null
  }

  export type UserTokenCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    createdAt: number
    expiresAt: number
    updatedAt: number
    _all: number
  }


  export type UserTokenAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type UserTokenSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type UserTokenMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
    expiresAt?: true
    updatedAt?: true
  }

  export type UserTokenMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
    expiresAt?: true
    updatedAt?: true
  }

  export type UserTokenCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    createdAt?: true
    expiresAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserToken to aggregate.
     */
    where?: UserTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserTokens to fetch.
     */
    orderBy?: UserTokenOrderByWithRelationInput | UserTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserTokens
    **/
    _count?: true | UserTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserTokenAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserTokenSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserTokenMaxAggregateInputType
  }

  export type GetUserTokenAggregateType<T extends UserTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateUserToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserToken[P]>
      : GetScalarType<T[P], AggregateUserToken[P]>
  }




  export type UserTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserTokenWhereInput
    orderBy?: UserTokenOrderByWithAggregationInput | UserTokenOrderByWithAggregationInput[]
    by: UserTokenScalarFieldEnum[] | UserTokenScalarFieldEnum
    having?: UserTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserTokenCountAggregateInputType | true
    _avg?: UserTokenAvgAggregateInputType
    _sum?: UserTokenSumAggregateInputType
    _min?: UserTokenMinAggregateInputType
    _max?: UserTokenMaxAggregateInputType
  }

  export type UserTokenGroupByOutputType = {
    id: number
    token: string
    userId: number
    createdAt: Date
    expiresAt: Date
    updatedAt: Date | null
    _count: UserTokenCountAggregateOutputType | null
    _avg: UserTokenAvgAggregateOutputType | null
    _sum: UserTokenSumAggregateOutputType | null
    _min: UserTokenMinAggregateOutputType | null
    _max: UserTokenMaxAggregateOutputType | null
  }

  type GetUserTokenGroupByPayload<T extends UserTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserTokenGroupByOutputType[P]>
            : GetScalarType<T[P], UserTokenGroupByOutputType[P]>
        }
      >
    >


  export type UserTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userToken"]>

  export type UserTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userToken"]>

  export type UserTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userToken"]>

  export type UserTokenSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    createdAt?: boolean
    expiresAt?: boolean
    updatedAt?: boolean
  }

  export type UserTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token" | "userId" | "createdAt" | "expiresAt" | "updatedAt", ExtArgs["result"]["userToken"]>
  export type UserTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type UserTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type UserTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $UserTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserToken"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      token: string
      userId: number
      createdAt: Date
      expiresAt: Date
      updatedAt: Date | null
    }, ExtArgs["result"]["userToken"]>
    composites: {}
  }

  type UserTokenGetPayload<S extends boolean | null | undefined | UserTokenDefaultArgs> = $Result.GetResult<Prisma.$UserTokenPayload, S>

  type UserTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserTokenCountAggregateInputType | true
    }

  export interface UserTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserToken'], meta: { name: 'UserToken' } }
    /**
     * Find zero or one UserToken that matches the filter.
     * @param {UserTokenFindUniqueArgs} args - Arguments to find a UserToken
     * @example
     * // Get one UserToken
     * const userToken = await prisma.userToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserTokenFindUniqueArgs>(args: SelectSubset<T, UserTokenFindUniqueArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one UserToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserTokenFindUniqueOrThrowArgs} args - Arguments to find a UserToken
     * @example
     * // Get one UserToken
     * const userToken = await prisma.userToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, UserTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenFindFirstArgs} args - Arguments to find a UserToken
     * @example
     * // Get one UserToken
     * const userToken = await prisma.userToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserTokenFindFirstArgs>(args?: SelectSubset<T, UserTokenFindFirstArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first UserToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenFindFirstOrThrowArgs} args - Arguments to find a UserToken
     * @example
     * // Get one UserToken
     * const userToken = await prisma.userToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, UserTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more UserTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserTokens
     * const userTokens = await prisma.userToken.findMany()
     * 
     * // Get first 10 UserTokens
     * const userTokens = await prisma.userToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userTokenWithIdOnly = await prisma.userToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserTokenFindManyArgs>(args?: SelectSubset<T, UserTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a UserToken.
     * @param {UserTokenCreateArgs} args - Arguments to create a UserToken.
     * @example
     * // Create one UserToken
     * const UserToken = await prisma.userToken.create({
     *   data: {
     *     // ... data to create a UserToken
     *   }
     * })
     * 
     */
    create<T extends UserTokenCreateArgs>(args: SelectSubset<T, UserTokenCreateArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many UserTokens.
     * @param {UserTokenCreateManyArgs} args - Arguments to create many UserTokens.
     * @example
     * // Create many UserTokens
     * const userToken = await prisma.userToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserTokenCreateManyArgs>(args?: SelectSubset<T, UserTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserTokens and returns the data saved in the database.
     * @param {UserTokenCreateManyAndReturnArgs} args - Arguments to create many UserTokens.
     * @example
     * // Create many UserTokens
     * const userToken = await prisma.userToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserTokens and only return the `id`
     * const userTokenWithIdOnly = await prisma.userToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, UserTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a UserToken.
     * @param {UserTokenDeleteArgs} args - Arguments to delete one UserToken.
     * @example
     * // Delete one UserToken
     * const UserToken = await prisma.userToken.delete({
     *   where: {
     *     // ... filter to delete one UserToken
     *   }
     * })
     * 
     */
    delete<T extends UserTokenDeleteArgs>(args: SelectSubset<T, UserTokenDeleteArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one UserToken.
     * @param {UserTokenUpdateArgs} args - Arguments to update one UserToken.
     * @example
     * // Update one UserToken
     * const userToken = await prisma.userToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserTokenUpdateArgs>(args: SelectSubset<T, UserTokenUpdateArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more UserTokens.
     * @param {UserTokenDeleteManyArgs} args - Arguments to filter UserTokens to delete.
     * @example
     * // Delete a few UserTokens
     * const { count } = await prisma.userToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserTokenDeleteManyArgs>(args?: SelectSubset<T, UserTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserTokens
     * const userToken = await prisma.userToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserTokenUpdateManyArgs>(args: SelectSubset<T, UserTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserTokens and returns the data updated in the database.
     * @param {UserTokenUpdateManyAndReturnArgs} args - Arguments to update many UserTokens.
     * @example
     * // Update many UserTokens
     * const userToken = await prisma.userToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more UserTokens and only return the `id`
     * const userTokenWithIdOnly = await prisma.userToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, UserTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one UserToken.
     * @param {UserTokenUpsertArgs} args - Arguments to update or create a UserToken.
     * @example
     * // Update or create a UserToken
     * const userToken = await prisma.userToken.upsert({
     *   create: {
     *     // ... data to create a UserToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserToken we want to update
     *   }
     * })
     */
    upsert<T extends UserTokenUpsertArgs>(args: SelectSubset<T, UserTokenUpsertArgs<ExtArgs>>): Prisma__UserTokenClient<$Result.GetResult<Prisma.$UserTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of UserTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenCountArgs} args - Arguments to filter UserTokens to count.
     * @example
     * // Count the number of UserTokens
     * const count = await prisma.userToken.count({
     *   where: {
     *     // ... the filter for the UserTokens we want to count
     *   }
     * })
    **/
    count<T extends UserTokenCountArgs>(
      args?: Subset<T, UserTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserTokenAggregateArgs>(args: Subset<T, UserTokenAggregateArgs>): Prisma.PrismaPromise<GetUserTokenAggregateType<T>>

    /**
     * Group by UserToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserTokenGroupByArgs['orderBy'] }
        : { orderBy?: UserTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserToken model
   */
  readonly fields: UserTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserToken model
   */
  interface UserTokenFieldRefs {
    readonly id: FieldRef<"UserToken", 'Int'>
    readonly token: FieldRef<"UserToken", 'String'>
    readonly userId: FieldRef<"UserToken", 'Int'>
    readonly createdAt: FieldRef<"UserToken", 'DateTime'>
    readonly expiresAt: FieldRef<"UserToken", 'DateTime'>
    readonly updatedAt: FieldRef<"UserToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserToken findUnique
   */
  export type UserTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter, which UserToken to fetch.
     */
    where: UserTokenWhereUniqueInput
  }

  /**
   * UserToken findUniqueOrThrow
   */
  export type UserTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter, which UserToken to fetch.
     */
    where: UserTokenWhereUniqueInput
  }

  /**
   * UserToken findFirst
   */
  export type UserTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter, which UserToken to fetch.
     */
    where?: UserTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserTokens to fetch.
     */
    orderBy?: UserTokenOrderByWithRelationInput | UserTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserTokens.
     */
    cursor?: UserTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserTokens.
     */
    distinct?: UserTokenScalarFieldEnum | UserTokenScalarFieldEnum[]
  }

  /**
   * UserToken findFirstOrThrow
   */
  export type UserTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter, which UserToken to fetch.
     */
    where?: UserTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserTokens to fetch.
     */
    orderBy?: UserTokenOrderByWithRelationInput | UserTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserTokens.
     */
    cursor?: UserTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserTokens.
     */
    distinct?: UserTokenScalarFieldEnum | UserTokenScalarFieldEnum[]
  }

  /**
   * UserToken findMany
   */
  export type UserTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter, which UserTokens to fetch.
     */
    where?: UserTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserTokens to fetch.
     */
    orderBy?: UserTokenOrderByWithRelationInput | UserTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserTokens.
     */
    cursor?: UserTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserTokens.
     */
    distinct?: UserTokenScalarFieldEnum | UserTokenScalarFieldEnum[]
  }

  /**
   * UserToken create
   */
  export type UserTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a UserToken.
     */
    data: XOR<UserTokenCreateInput, UserTokenUncheckedCreateInput>
  }

  /**
   * UserToken createMany
   */
  export type UserTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserTokens.
     */
    data: UserTokenCreateManyInput | UserTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserToken createManyAndReturn
   */
  export type UserTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * The data used to create many UserTokens.
     */
    data: UserTokenCreateManyInput | UserTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserToken update
   */
  export type UserTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a UserToken.
     */
    data: XOR<UserTokenUpdateInput, UserTokenUncheckedUpdateInput>
    /**
     * Choose, which UserToken to update.
     */
    where: UserTokenWhereUniqueInput
  }

  /**
   * UserToken updateMany
   */
  export type UserTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserTokens.
     */
    data: XOR<UserTokenUpdateManyMutationInput, UserTokenUncheckedUpdateManyInput>
    /**
     * Filter which UserTokens to update
     */
    where?: UserTokenWhereInput
    /**
     * Limit how many UserTokens to update.
     */
    limit?: number
  }

  /**
   * UserToken updateManyAndReturn
   */
  export type UserTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * The data used to update UserTokens.
     */
    data: XOR<UserTokenUpdateManyMutationInput, UserTokenUncheckedUpdateManyInput>
    /**
     * Filter which UserTokens to update
     */
    where?: UserTokenWhereInput
    /**
     * Limit how many UserTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserToken upsert
   */
  export type UserTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the UserToken to update in case it exists.
     */
    where: UserTokenWhereUniqueInput
    /**
     * In case the UserToken found by the `where` argument doesn't exist, create a new UserToken with this data.
     */
    create: XOR<UserTokenCreateInput, UserTokenUncheckedCreateInput>
    /**
     * In case the UserToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserTokenUpdateInput, UserTokenUncheckedUpdateInput>
  }

  /**
   * UserToken delete
   */
  export type UserTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
    /**
     * Filter which UserToken to delete.
     */
    where: UserTokenWhereUniqueInput
  }

  /**
   * UserToken deleteMany
   */
  export type UserTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserTokens to delete
     */
    where?: UserTokenWhereInput
    /**
     * Limit how many UserTokens to delete.
     */
    limit?: number
  }

  /**
   * UserToken without action
   */
  export type UserTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserToken
     */
    select?: UserTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the UserToken
     */
    omit?: UserTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserTokenInclude<ExtArgs> | null
  }


  /**
   * Model Profile
   */

  export type AggregateProfile = {
    _count: ProfileCountAggregateOutputType | null
    _avg: ProfileAvgAggregateOutputType | null
    _sum: ProfileSumAggregateOutputType | null
    _min: ProfileMinAggregateOutputType | null
    _max: ProfileMaxAggregateOutputType | null
  }

  export type ProfileAvgAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type ProfileSumAggregateOutputType = {
    id: number | null
    userId: number | null
  }

  export type ProfileMinAggregateOutputType = {
    id: number | null
    bio: string | null
    fullName: string | null
    phoneNumber: string | null
    profileImage: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: number | null
  }

  export type ProfileMaxAggregateOutputType = {
    id: number | null
    bio: string | null
    fullName: string | null
    phoneNumber: string | null
    profileImage: string | null
    createdAt: Date | null
    updatedAt: Date | null
    userId: number | null
  }

  export type ProfileCountAggregateOutputType = {
    id: number
    bio: number
    fullName: number
    phoneNumber: number
    profileImage: number
    createdAt: number
    updatedAt: number
    userId: number
    _all: number
  }


  export type ProfileAvgAggregateInputType = {
    id?: true
    userId?: true
  }

  export type ProfileSumAggregateInputType = {
    id?: true
    userId?: true
  }

  export type ProfileMinAggregateInputType = {
    id?: true
    bio?: true
    fullName?: true
    phoneNumber?: true
    profileImage?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
  }

  export type ProfileMaxAggregateInputType = {
    id?: true
    bio?: true
    fullName?: true
    phoneNumber?: true
    profileImage?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
  }

  export type ProfileCountAggregateInputType = {
    id?: true
    bio?: true
    fullName?: true
    phoneNumber?: true
    profileImage?: true
    createdAt?: true
    updatedAt?: true
    userId?: true
    _all?: true
  }

  export type ProfileAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Profile to aggregate.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Profiles
    **/
    _count?: true | ProfileCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProfileAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProfileSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProfileMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProfileMaxAggregateInputType
  }

  export type GetProfileAggregateType<T extends ProfileAggregateArgs> = {
        [P in keyof T & keyof AggregateProfile]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProfile[P]>
      : GetScalarType<T[P], AggregateProfile[P]>
  }




  export type ProfileGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProfileWhereInput
    orderBy?: ProfileOrderByWithAggregationInput | ProfileOrderByWithAggregationInput[]
    by: ProfileScalarFieldEnum[] | ProfileScalarFieldEnum
    having?: ProfileScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProfileCountAggregateInputType | true
    _avg?: ProfileAvgAggregateInputType
    _sum?: ProfileSumAggregateInputType
    _min?: ProfileMinAggregateInputType
    _max?: ProfileMaxAggregateInputType
  }

  export type ProfileGroupByOutputType = {
    id: number
    bio: string | null
    fullName: string | null
    phoneNumber: string | null
    profileImage: string | null
    createdAt: Date
    updatedAt: Date | null
    userId: number
    _count: ProfileCountAggregateOutputType | null
    _avg: ProfileAvgAggregateOutputType | null
    _sum: ProfileSumAggregateOutputType | null
    _min: ProfileMinAggregateOutputType | null
    _max: ProfileMaxAggregateOutputType | null
  }

  type GetProfileGroupByPayload<T extends ProfileGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProfileGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProfileGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProfileGroupByOutputType[P]>
            : GetScalarType<T[P], ProfileGroupByOutputType[P]>
        }
      >
    >


  export type ProfileSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bio?: boolean
    fullName?: boolean
    phoneNumber?: boolean
    profileImage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bio?: boolean
    fullName?: boolean
    phoneNumber?: boolean
    profileImage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    bio?: boolean
    fullName?: boolean
    phoneNumber?: boolean
    profileImage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["profile"]>

  export type ProfileSelectScalar = {
    id?: boolean
    bio?: boolean
    fullName?: boolean
    phoneNumber?: boolean
    profileImage?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    userId?: boolean
  }

  export type ProfileOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "bio" | "fullName" | "phoneNumber" | "profileImage" | "createdAt" | "updatedAt" | "userId", ExtArgs["result"]["profile"]>
  export type ProfileInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProfileIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProfileIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProfilePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Profile"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      bio: string | null
      fullName: string | null
      phoneNumber: string | null
      profileImage: string | null
      createdAt: Date
      updatedAt: Date | null
      userId: number
    }, ExtArgs["result"]["profile"]>
    composites: {}
  }

  type ProfileGetPayload<S extends boolean | null | undefined | ProfileDefaultArgs> = $Result.GetResult<Prisma.$ProfilePayload, S>

  type ProfileCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProfileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProfileCountAggregateInputType | true
    }

  export interface ProfileDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Profile'], meta: { name: 'Profile' } }
    /**
     * Find zero or one Profile that matches the filter.
     * @param {ProfileFindUniqueArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProfileFindUniqueArgs>(args: SelectSubset<T, ProfileFindUniqueArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Profile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProfileFindUniqueOrThrowArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProfileFindUniqueOrThrowArgs>(args: SelectSubset<T, ProfileFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindFirstArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProfileFindFirstArgs>(args?: SelectSubset<T, ProfileFindFirstArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Profile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindFirstOrThrowArgs} args - Arguments to find a Profile
     * @example
     * // Get one Profile
     * const profile = await prisma.profile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProfileFindFirstOrThrowArgs>(args?: SelectSubset<T, ProfileFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Profiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Profiles
     * const profiles = await prisma.profile.findMany()
     * 
     * // Get first 10 Profiles
     * const profiles = await prisma.profile.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const profileWithIdOnly = await prisma.profile.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProfileFindManyArgs>(args?: SelectSubset<T, ProfileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Profile.
     * @param {ProfileCreateArgs} args - Arguments to create a Profile.
     * @example
     * // Create one Profile
     * const Profile = await prisma.profile.create({
     *   data: {
     *     // ... data to create a Profile
     *   }
     * })
     * 
     */
    create<T extends ProfileCreateArgs>(args: SelectSubset<T, ProfileCreateArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Profiles.
     * @param {ProfileCreateManyArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profile = await prisma.profile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProfileCreateManyArgs>(args?: SelectSubset<T, ProfileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Profiles and returns the data saved in the database.
     * @param {ProfileCreateManyAndReturnArgs} args - Arguments to create many Profiles.
     * @example
     * // Create many Profiles
     * const profile = await prisma.profile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Profiles and only return the `id`
     * const profileWithIdOnly = await prisma.profile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProfileCreateManyAndReturnArgs>(args?: SelectSubset<T, ProfileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Profile.
     * @param {ProfileDeleteArgs} args - Arguments to delete one Profile.
     * @example
     * // Delete one Profile
     * const Profile = await prisma.profile.delete({
     *   where: {
     *     // ... filter to delete one Profile
     *   }
     * })
     * 
     */
    delete<T extends ProfileDeleteArgs>(args: SelectSubset<T, ProfileDeleteArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Profile.
     * @param {ProfileUpdateArgs} args - Arguments to update one Profile.
     * @example
     * // Update one Profile
     * const profile = await prisma.profile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProfileUpdateArgs>(args: SelectSubset<T, ProfileUpdateArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Profiles.
     * @param {ProfileDeleteManyArgs} args - Arguments to filter Profiles to delete.
     * @example
     * // Delete a few Profiles
     * const { count } = await prisma.profile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProfileDeleteManyArgs>(args?: SelectSubset<T, ProfileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Profiles
     * const profile = await prisma.profile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProfileUpdateManyArgs>(args: SelectSubset<T, ProfileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Profiles and returns the data updated in the database.
     * @param {ProfileUpdateManyAndReturnArgs} args - Arguments to update many Profiles.
     * @example
     * // Update many Profiles
     * const profile = await prisma.profile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Profiles and only return the `id`
     * const profileWithIdOnly = await prisma.profile.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProfileUpdateManyAndReturnArgs>(args: SelectSubset<T, ProfileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Profile.
     * @param {ProfileUpsertArgs} args - Arguments to update or create a Profile.
     * @example
     * // Update or create a Profile
     * const profile = await prisma.profile.upsert({
     *   create: {
     *     // ... data to create a Profile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Profile we want to update
     *   }
     * })
     */
    upsert<T extends ProfileUpsertArgs>(args: SelectSubset<T, ProfileUpsertArgs<ExtArgs>>): Prisma__ProfileClient<$Result.GetResult<Prisma.$ProfilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Profiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileCountArgs} args - Arguments to filter Profiles to count.
     * @example
     * // Count the number of Profiles
     * const count = await prisma.profile.count({
     *   where: {
     *     // ... the filter for the Profiles we want to count
     *   }
     * })
    **/
    count<T extends ProfileCountArgs>(
      args?: Subset<T, ProfileCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProfileCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Profile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProfileAggregateArgs>(args: Subset<T, ProfileAggregateArgs>): Prisma.PrismaPromise<GetProfileAggregateType<T>>

    /**
     * Group by Profile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProfileGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProfileGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProfileGroupByArgs['orderBy'] }
        : { orderBy?: ProfileGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProfileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Profile model
   */
  readonly fields: ProfileFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Profile.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProfileClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Profile model
   */
  interface ProfileFieldRefs {
    readonly id: FieldRef<"Profile", 'Int'>
    readonly bio: FieldRef<"Profile", 'String'>
    readonly fullName: FieldRef<"Profile", 'String'>
    readonly phoneNumber: FieldRef<"Profile", 'String'>
    readonly profileImage: FieldRef<"Profile", 'String'>
    readonly createdAt: FieldRef<"Profile", 'DateTime'>
    readonly updatedAt: FieldRef<"Profile", 'DateTime'>
    readonly userId: FieldRef<"Profile", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Profile findUnique
   */
  export type ProfileFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile findUniqueOrThrow
   */
  export type ProfileFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile findFirst
   */
  export type ProfileFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Profiles.
     */
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile findFirstOrThrow
   */
  export type ProfileFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profile to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Profiles.
     */
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile findMany
   */
  export type ProfileFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter, which Profiles to fetch.
     */
    where?: ProfileWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Profiles to fetch.
     */
    orderBy?: ProfileOrderByWithRelationInput | ProfileOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Profiles.
     */
    cursor?: ProfileWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Profiles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Profiles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Profiles.
     */
    distinct?: ProfileScalarFieldEnum | ProfileScalarFieldEnum[]
  }

  /**
   * Profile create
   */
  export type ProfileCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The data needed to create a Profile.
     */
    data: XOR<ProfileCreateInput, ProfileUncheckedCreateInput>
  }

  /**
   * Profile createMany
   */
  export type ProfileCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Profiles.
     */
    data: ProfileCreateManyInput | ProfileCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Profile createManyAndReturn
   */
  export type ProfileCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * The data used to create many Profiles.
     */
    data: ProfileCreateManyInput | ProfileCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Profile update
   */
  export type ProfileUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The data needed to update a Profile.
     */
    data: XOR<ProfileUpdateInput, ProfileUncheckedUpdateInput>
    /**
     * Choose, which Profile to update.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile updateMany
   */
  export type ProfileUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Profiles.
     */
    data: XOR<ProfileUpdateManyMutationInput, ProfileUncheckedUpdateManyInput>
    /**
     * Filter which Profiles to update
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to update.
     */
    limit?: number
  }

  /**
   * Profile updateManyAndReturn
   */
  export type ProfileUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * The data used to update Profiles.
     */
    data: XOR<ProfileUpdateManyMutationInput, ProfileUncheckedUpdateManyInput>
    /**
     * Filter which Profiles to update
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Profile upsert
   */
  export type ProfileUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * The filter to search for the Profile to update in case it exists.
     */
    where: ProfileWhereUniqueInput
    /**
     * In case the Profile found by the `where` argument doesn't exist, create a new Profile with this data.
     */
    create: XOR<ProfileCreateInput, ProfileUncheckedCreateInput>
    /**
     * In case the Profile was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProfileUpdateInput, ProfileUncheckedUpdateInput>
  }

  /**
   * Profile delete
   */
  export type ProfileDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
    /**
     * Filter which Profile to delete.
     */
    where: ProfileWhereUniqueInput
  }

  /**
   * Profile deleteMany
   */
  export type ProfileDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Profiles to delete
     */
    where?: ProfileWhereInput
    /**
     * Limit how many Profiles to delete.
     */
    limit?: number
  }

  /**
   * Profile without action
   */
  export type ProfileDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Profile
     */
    select?: ProfileSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Profile
     */
    omit?: ProfileOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProfileInclude<ExtArgs> | null
  }


  /**
   * Model Category
   */

  export type AggregateCategory = {
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  export type CategoryAvgAggregateOutputType = {
    id: number | null
  }

  export type CategorySumAggregateOutputType = {
    id: number | null
  }

  export type CategoryMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryCountAggregateOutputType = {
    id: number
    name: number
    description: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CategoryAvgAggregateInputType = {
    id?: true
  }

  export type CategorySumAggregateInputType = {
    id?: true
  }

  export type CategoryMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Category to aggregate.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Categories
    **/
    _count?: true | CategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryMaxAggregateInputType
  }

  export type GetCategoryAggregateType<T extends CategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategory[P]>
      : GetScalarType<T[P], AggregateCategory[P]>
  }




  export type CategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithAggregationInput | CategoryOrderByWithAggregationInput[]
    by: CategoryScalarFieldEnum[] | CategoryScalarFieldEnum
    having?: CategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryCountAggregateInputType | true
    _avg?: CategoryAvgAggregateInputType
    _sum?: CategorySumAggregateInputType
    _min?: CategoryMinAggregateInputType
    _max?: CategoryMaxAggregateInputType
  }

  export type CategoryGroupByOutputType = {
    id: number
    name: string
    description: string | null
    createdAt: Date
    updatedAt: Date | null
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  type GetCategoryGroupByPayload<T extends CategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryGroupByOutputType[P]>
        }
      >
    >


  export type CategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    promises?: boolean | Category$promisesArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["category"]>

  export type CategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["category"]>

  export type CategorySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["category"]>

  export type CategorySelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CategoryOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "createdAt" | "updatedAt", ExtArgs["result"]["category"]>
  export type CategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promises?: boolean | Category$promisesArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CategoryIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Category"
    objects: {
      promises: Prisma.$PromisePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string | null
      createdAt: Date
      updatedAt: Date | null
    }, ExtArgs["result"]["category"]>
    composites: {}
  }

  type CategoryGetPayload<S extends boolean | null | undefined | CategoryDefaultArgs> = $Result.GetResult<Prisma.$CategoryPayload, S>

  type CategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CategoryCountAggregateInputType | true
    }

  export interface CategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Category'], meta: { name: 'Category' } }
    /**
     * Find zero or one Category that matches the filter.
     * @param {CategoryFindUniqueArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategoryFindUniqueArgs>(args: SelectSubset<T, CategoryFindUniqueArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Category that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CategoryFindUniqueOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, CategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategoryFindFirstArgs>(args?: SelectSubset<T, CategoryFindFirstArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Category that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, CategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Categories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Categories
     * const categories = await prisma.category.findMany()
     * 
     * // Get first 10 Categories
     * const categories = await prisma.category.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categoryWithIdOnly = await prisma.category.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CategoryFindManyArgs>(args?: SelectSubset<T, CategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Category.
     * @param {CategoryCreateArgs} args - Arguments to create a Category.
     * @example
     * // Create one Category
     * const Category = await prisma.category.create({
     *   data: {
     *     // ... data to create a Category
     *   }
     * })
     * 
     */
    create<T extends CategoryCreateArgs>(args: SelectSubset<T, CategoryCreateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Categories.
     * @param {CategoryCreateManyArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategoryCreateManyArgs>(args?: SelectSubset<T, CategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Categories and returns the data saved in the database.
     * @param {CategoryCreateManyAndReturnArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Categories and only return the `id`
     * const categoryWithIdOnly = await prisma.category.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, CategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Category.
     * @param {CategoryDeleteArgs} args - Arguments to delete one Category.
     * @example
     * // Delete one Category
     * const Category = await prisma.category.delete({
     *   where: {
     *     // ... filter to delete one Category
     *   }
     * })
     * 
     */
    delete<T extends CategoryDeleteArgs>(args: SelectSubset<T, CategoryDeleteArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Category.
     * @param {CategoryUpdateArgs} args - Arguments to update one Category.
     * @example
     * // Update one Category
     * const category = await prisma.category.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategoryUpdateArgs>(args: SelectSubset<T, CategoryUpdateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Categories.
     * @param {CategoryDeleteManyArgs} args - Arguments to filter Categories to delete.
     * @example
     * // Delete a few Categories
     * const { count } = await prisma.category.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategoryDeleteManyArgs>(args?: SelectSubset<T, CategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategoryUpdateManyArgs>(args: SelectSubset<T, CategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories and returns the data updated in the database.
     * @param {CategoryUpdateManyAndReturnArgs} args - Arguments to update many Categories.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Categories and only return the `id`
     * const categoryWithIdOnly = await prisma.category.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CategoryUpdateManyAndReturnArgs>(args: SelectSubset<T, CategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Category.
     * @param {CategoryUpsertArgs} args - Arguments to update or create a Category.
     * @example
     * // Update or create a Category
     * const category = await prisma.category.upsert({
     *   create: {
     *     // ... data to create a Category
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Category we want to update
     *   }
     * })
     */
    upsert<T extends CategoryUpsertArgs>(args: SelectSubset<T, CategoryUpsertArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryCountArgs} args - Arguments to filter Categories to count.
     * @example
     * // Count the number of Categories
     * const count = await prisma.category.count({
     *   where: {
     *     // ... the filter for the Categories we want to count
     *   }
     * })
    **/
    count<T extends CategoryCountArgs>(
      args?: Subset<T, CategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategoryAggregateArgs>(args: Subset<T, CategoryAggregateArgs>): Prisma.PrismaPromise<GetCategoryAggregateType<T>>

    /**
     * Group by Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategoryGroupByArgs['orderBy'] }
        : { orderBy?: CategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Category model
   */
  readonly fields: CategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Category.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    promises<T extends Category$promisesArgs<ExtArgs> = {}>(args?: Subset<T, Category$promisesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Category model
   */
  interface CategoryFieldRefs {
    readonly id: FieldRef<"Category", 'Int'>
    readonly name: FieldRef<"Category", 'String'>
    readonly description: FieldRef<"Category", 'String'>
    readonly createdAt: FieldRef<"Category", 'DateTime'>
    readonly updatedAt: FieldRef<"Category", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Category findUnique
   */
  export type CategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findUniqueOrThrow
   */
  export type CategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findFirst
   */
  export type CategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findFirstOrThrow
   */
  export type CategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findMany
   */
  export type CategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Categories to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category create
   */
  export type CategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a Category.
     */
    data: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
  }

  /**
   * Category createMany
   */
  export type CategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Category createManyAndReturn
   */
  export type CategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Category update
   */
  export type CategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a Category.
     */
    data: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
    /**
     * Choose, which Category to update.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category updateMany
   */
  export type CategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Categories.
     */
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyInput>
    /**
     * Filter which Categories to update
     */
    where?: CategoryWhereInput
    /**
     * Limit how many Categories to update.
     */
    limit?: number
  }

  /**
   * Category updateManyAndReturn
   */
  export type CategoryUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * The data used to update Categories.
     */
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyInput>
    /**
     * Filter which Categories to update
     */
    where?: CategoryWhereInput
    /**
     * Limit how many Categories to update.
     */
    limit?: number
  }

  /**
   * Category upsert
   */
  export type CategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the Category to update in case it exists.
     */
    where: CategoryWhereUniqueInput
    /**
     * In case the Category found by the `where` argument doesn't exist, create a new Category with this data.
     */
    create: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
    /**
     * In case the Category was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
  }

  /**
   * Category delete
   */
  export type CategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter which Category to delete.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category deleteMany
   */
  export type CategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Categories to delete
     */
    where?: CategoryWhereInput
    /**
     * Limit how many Categories to delete.
     */
    limit?: number
  }

  /**
   * Category.promises
   */
  export type Category$promisesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    where?: PromiseWhereInput
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    cursor?: PromiseWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PromiseScalarFieldEnum | PromiseScalarFieldEnum[]
  }

  /**
   * Category without action
   */
  export type CategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Category
     */
    omit?: CategoryOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
  }


  /**
   * Model Promise
   */

  export type AggregatePromise = {
    _count: PromiseCountAggregateOutputType | null
    _avg: PromiseAvgAggregateOutputType | null
    _sum: PromiseSumAggregateOutputType | null
    _min: PromiseMinAggregateOutputType | null
    _max: PromiseMaxAggregateOutputType | null
  }

  export type PromiseAvgAggregateOutputType = {
    id: number | null
    dailyDeadlineHour: number | null
    dailyDeadlineMinute: number | null
    gracePeriodMinutes: number | null
    fulfilledCount: number | null
    cancelledCount: number | null
    categoryId: number | null
    userId: number | null
  }

  export type PromiseSumAggregateOutputType = {
    id: number | null
    dailyDeadlineHour: number | null
    dailyDeadlineMinute: number | null
    gracePeriodMinutes: number | null
    fulfilledCount: number | null
    cancelledCount: number | null
    categoryId: number | null
    userId: number | null
  }

  export type PromiseMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    fullName: string | null
    gender: string | null
    nextOfKin: string | null
    address: string | null
    status: $Enums.PromiseStatus | null
    priority: $Enums.PromisePriority | null
    promiseType: $Enums.PromiseType | null
    recurrenceFrequency: $Enums.RecurrenceFrequency | null
    startDate: Date | null
    endDate: Date | null
    dailyDeadlineHour: number | null
    dailyDeadlineMinute: number | null
    gracePeriodMinutes: number | null
    timeZone: string | null
    dueDate: Date | null
    completedAt: Date | null
    fulfilledCount: number | null
    cancelledCount: number | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
    categoryId: number | null
    userId: number | null
  }

  export type PromiseMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    fullName: string | null
    gender: string | null
    nextOfKin: string | null
    address: string | null
    status: $Enums.PromiseStatus | null
    priority: $Enums.PromisePriority | null
    promiseType: $Enums.PromiseType | null
    recurrenceFrequency: $Enums.RecurrenceFrequency | null
    startDate: Date | null
    endDate: Date | null
    dailyDeadlineHour: number | null
    dailyDeadlineMinute: number | null
    gracePeriodMinutes: number | null
    timeZone: string | null
    dueDate: Date | null
    completedAt: Date | null
    fulfilledCount: number | null
    cancelledCount: number | null
    notes: string | null
    createdAt: Date | null
    updatedAt: Date | null
    categoryId: number | null
    userId: number | null
  }

  export type PromiseCountAggregateOutputType = {
    id: number
    title: number
    description: number
    fullName: number
    gender: number
    nextOfKin: number
    address: number
    status: number
    priority: number
    promiseType: number
    recurrenceFrequency: number
    startDate: number
    endDate: number
    dailyDeadlineHour: number
    dailyDeadlineMinute: number
    gracePeriodMinutes: number
    timeZone: number
    dueDate: number
    completedAt: number
    fulfilledCount: number
    cancelledCount: number
    notes: number
    createdAt: number
    updatedAt: number
    categoryId: number
    userId: number
    _all: number
  }


  export type PromiseAvgAggregateInputType = {
    id?: true
    dailyDeadlineHour?: true
    dailyDeadlineMinute?: true
    gracePeriodMinutes?: true
    fulfilledCount?: true
    cancelledCount?: true
    categoryId?: true
    userId?: true
  }

  export type PromiseSumAggregateInputType = {
    id?: true
    dailyDeadlineHour?: true
    dailyDeadlineMinute?: true
    gracePeriodMinutes?: true
    fulfilledCount?: true
    cancelledCount?: true
    categoryId?: true
    userId?: true
  }

  export type PromiseMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    fullName?: true
    gender?: true
    nextOfKin?: true
    address?: true
    status?: true
    priority?: true
    promiseType?: true
    recurrenceFrequency?: true
    startDate?: true
    endDate?: true
    dailyDeadlineHour?: true
    dailyDeadlineMinute?: true
    gracePeriodMinutes?: true
    timeZone?: true
    dueDate?: true
    completedAt?: true
    fulfilledCount?: true
    cancelledCount?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
    userId?: true
  }

  export type PromiseMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    fullName?: true
    gender?: true
    nextOfKin?: true
    address?: true
    status?: true
    priority?: true
    promiseType?: true
    recurrenceFrequency?: true
    startDate?: true
    endDate?: true
    dailyDeadlineHour?: true
    dailyDeadlineMinute?: true
    gracePeriodMinutes?: true
    timeZone?: true
    dueDate?: true
    completedAt?: true
    fulfilledCount?: true
    cancelledCount?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
    userId?: true
  }

  export type PromiseCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    fullName?: true
    gender?: true
    nextOfKin?: true
    address?: true
    status?: true
    priority?: true
    promiseType?: true
    recurrenceFrequency?: true
    startDate?: true
    endDate?: true
    dailyDeadlineHour?: true
    dailyDeadlineMinute?: true
    gracePeriodMinutes?: true
    timeZone?: true
    dueDate?: true
    completedAt?: true
    fulfilledCount?: true
    cancelledCount?: true
    notes?: true
    createdAt?: true
    updatedAt?: true
    categoryId?: true
    userId?: true
    _all?: true
  }

  export type PromiseAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Promise to aggregate.
     */
    where?: PromiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Promises to fetch.
     */
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Promises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Promises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Promises
    **/
    _count?: true | PromiseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromiseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromiseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromiseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromiseMaxAggregateInputType
  }

  export type GetPromiseAggregateType<T extends PromiseAggregateArgs> = {
        [P in keyof T & keyof AggregatePromise]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromise[P]>
      : GetScalarType<T[P], AggregatePromise[P]>
  }




  export type PromiseGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromiseWhereInput
    orderBy?: PromiseOrderByWithAggregationInput | PromiseOrderByWithAggregationInput[]
    by: PromiseScalarFieldEnum[] | PromiseScalarFieldEnum
    having?: PromiseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromiseCountAggregateInputType | true
    _avg?: PromiseAvgAggregateInputType
    _sum?: PromiseSumAggregateInputType
    _min?: PromiseMinAggregateInputType
    _max?: PromiseMaxAggregateInputType
  }

  export type PromiseGroupByOutputType = {
    id: number
    title: string
    description: string | null
    fullName: string
    gender: string
    nextOfKin: string | null
    address: string | null
    status: $Enums.PromiseStatus
    priority: $Enums.PromisePriority
    promiseType: $Enums.PromiseType
    recurrenceFrequency: $Enums.RecurrenceFrequency | null
    startDate: Date | null
    endDate: Date | null
    dailyDeadlineHour: number | null
    dailyDeadlineMinute: number | null
    gracePeriodMinutes: number
    timeZone: string
    dueDate: Date | null
    completedAt: Date | null
    fulfilledCount: number
    cancelledCount: number
    notes: string | null
    createdAt: Date
    updatedAt: Date
    categoryId: number
    userId: number
    _count: PromiseCountAggregateOutputType | null
    _avg: PromiseAvgAggregateOutputType | null
    _sum: PromiseSumAggregateOutputType | null
    _min: PromiseMinAggregateOutputType | null
    _max: PromiseMaxAggregateOutputType | null
  }

  type GetPromiseGroupByPayload<T extends PromiseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromiseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromiseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromiseGroupByOutputType[P]>
            : GetScalarType<T[P], PromiseGroupByOutputType[P]>
        }
      >
    >


  export type PromiseSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    fullName?: boolean
    gender?: boolean
    nextOfKin?: boolean
    address?: boolean
    status?: boolean
    priority?: boolean
    promiseType?: boolean
    recurrenceFrequency?: boolean
    startDate?: boolean
    endDate?: boolean
    dailyDeadlineHour?: boolean
    dailyDeadlineMinute?: boolean
    gracePeriodMinutes?: boolean
    timeZone?: boolean
    dueDate?: boolean
    completedAt?: boolean
    fulfilledCount?: boolean
    cancelledCount?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
    userId?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    occurrences?: boolean | Promise$occurrencesArgs<ExtArgs>
    _count?: boolean | PromiseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promise"]>

  export type PromiseSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    fullName?: boolean
    gender?: boolean
    nextOfKin?: boolean
    address?: boolean
    status?: boolean
    priority?: boolean
    promiseType?: boolean
    recurrenceFrequency?: boolean
    startDate?: boolean
    endDate?: boolean
    dailyDeadlineHour?: boolean
    dailyDeadlineMinute?: boolean
    gracePeriodMinutes?: boolean
    timeZone?: boolean
    dueDate?: boolean
    completedAt?: boolean
    fulfilledCount?: boolean
    cancelledCount?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
    userId?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promise"]>

  export type PromiseSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    fullName?: boolean
    gender?: boolean
    nextOfKin?: boolean
    address?: boolean
    status?: boolean
    priority?: boolean
    promiseType?: boolean
    recurrenceFrequency?: boolean
    startDate?: boolean
    endDate?: boolean
    dailyDeadlineHour?: boolean
    dailyDeadlineMinute?: boolean
    gracePeriodMinutes?: boolean
    timeZone?: boolean
    dueDate?: boolean
    completedAt?: boolean
    fulfilledCount?: boolean
    cancelledCount?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
    userId?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promise"]>

  export type PromiseSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    fullName?: boolean
    gender?: boolean
    nextOfKin?: boolean
    address?: boolean
    status?: boolean
    priority?: boolean
    promiseType?: boolean
    recurrenceFrequency?: boolean
    startDate?: boolean
    endDate?: boolean
    dailyDeadlineHour?: boolean
    dailyDeadlineMinute?: boolean
    gracePeriodMinutes?: boolean
    timeZone?: boolean
    dueDate?: boolean
    completedAt?: boolean
    fulfilledCount?: boolean
    cancelledCount?: boolean
    notes?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    categoryId?: boolean
    userId?: boolean
  }

  export type PromiseOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "description" | "fullName" | "gender" | "nextOfKin" | "address" | "status" | "priority" | "promiseType" | "recurrenceFrequency" | "startDate" | "endDate" | "dailyDeadlineHour" | "dailyDeadlineMinute" | "gracePeriodMinutes" | "timeZone" | "dueDate" | "completedAt" | "fulfilledCount" | "cancelledCount" | "notes" | "createdAt" | "updatedAt" | "categoryId" | "userId", ExtArgs["result"]["promise"]>
  export type PromiseInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
    occurrences?: boolean | Promise$occurrencesArgs<ExtArgs>
    _count?: boolean | PromiseCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PromiseIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type PromiseIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $PromisePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Promise"
    objects: {
      category: Prisma.$CategoryPayload<ExtArgs>
      user: Prisma.$UserPayload<ExtArgs>
      occurrences: Prisma.$PromiseOccurrencePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      fullName: string
      gender: string
      nextOfKin: string | null
      address: string | null
      status: $Enums.PromiseStatus
      priority: $Enums.PromisePriority
      promiseType: $Enums.PromiseType
      recurrenceFrequency: $Enums.RecurrenceFrequency | null
      startDate: Date | null
      endDate: Date | null
      dailyDeadlineHour: number | null
      dailyDeadlineMinute: number | null
      gracePeriodMinutes: number
      timeZone: string
      dueDate: Date | null
      completedAt: Date | null
      fulfilledCount: number
      cancelledCount: number
      notes: string | null
      createdAt: Date
      updatedAt: Date
      categoryId: number
      userId: number
    }, ExtArgs["result"]["promise"]>
    composites: {}
  }

  type PromiseGetPayload<S extends boolean | null | undefined | PromiseDefaultArgs> = $Result.GetResult<Prisma.$PromisePayload, S>

  type PromiseCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PromiseFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PromiseCountAggregateInputType | true
    }

  export interface PromiseDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Promise'], meta: { name: 'Promise' } }
    /**
     * Find zero or one Promise that matches the filter.
     * @param {PromiseFindUniqueArgs} args - Arguments to find a Promise
     * @example
     * // Get one Promise
     * const promise = await prisma.promise.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromiseFindUniqueArgs>(args: SelectSubset<T, PromiseFindUniqueArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Promise that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PromiseFindUniqueOrThrowArgs} args - Arguments to find a Promise
     * @example
     * // Get one Promise
     * const promise = await prisma.promise.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromiseFindUniqueOrThrowArgs>(args: SelectSubset<T, PromiseFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Promise that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseFindFirstArgs} args - Arguments to find a Promise
     * @example
     * // Get one Promise
     * const promise = await prisma.promise.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromiseFindFirstArgs>(args?: SelectSubset<T, PromiseFindFirstArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Promise that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseFindFirstOrThrowArgs} args - Arguments to find a Promise
     * @example
     * // Get one Promise
     * const promise = await prisma.promise.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromiseFindFirstOrThrowArgs>(args?: SelectSubset<T, PromiseFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Promises that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Promises
     * const promises = await prisma.promise.findMany()
     * 
     * // Get first 10 Promises
     * const promises = await prisma.promise.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promiseWithIdOnly = await prisma.promise.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromiseFindManyArgs>(args?: SelectSubset<T, PromiseFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Promise.
     * @param {PromiseCreateArgs} args - Arguments to create a Promise.
     * @example
     * // Create one Promise
     * const Promise = await prisma.promise.create({
     *   data: {
     *     // ... data to create a Promise
     *   }
     * })
     * 
     */
    create<T extends PromiseCreateArgs>(args: SelectSubset<T, PromiseCreateArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Promises.
     * @param {PromiseCreateManyArgs} args - Arguments to create many Promises.
     * @example
     * // Create many Promises
     * const promise = await prisma.promise.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromiseCreateManyArgs>(args?: SelectSubset<T, PromiseCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Promises and returns the data saved in the database.
     * @param {PromiseCreateManyAndReturnArgs} args - Arguments to create many Promises.
     * @example
     * // Create many Promises
     * const promise = await prisma.promise.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Promises and only return the `id`
     * const promiseWithIdOnly = await prisma.promise.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PromiseCreateManyAndReturnArgs>(args?: SelectSubset<T, PromiseCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Promise.
     * @param {PromiseDeleteArgs} args - Arguments to delete one Promise.
     * @example
     * // Delete one Promise
     * const Promise = await prisma.promise.delete({
     *   where: {
     *     // ... filter to delete one Promise
     *   }
     * })
     * 
     */
    delete<T extends PromiseDeleteArgs>(args: SelectSubset<T, PromiseDeleteArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Promise.
     * @param {PromiseUpdateArgs} args - Arguments to update one Promise.
     * @example
     * // Update one Promise
     * const promise = await prisma.promise.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromiseUpdateArgs>(args: SelectSubset<T, PromiseUpdateArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Promises.
     * @param {PromiseDeleteManyArgs} args - Arguments to filter Promises to delete.
     * @example
     * // Delete a few Promises
     * const { count } = await prisma.promise.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromiseDeleteManyArgs>(args?: SelectSubset<T, PromiseDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Promises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Promises
     * const promise = await prisma.promise.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromiseUpdateManyArgs>(args: SelectSubset<T, PromiseUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Promises and returns the data updated in the database.
     * @param {PromiseUpdateManyAndReturnArgs} args - Arguments to update many Promises.
     * @example
     * // Update many Promises
     * const promise = await prisma.promise.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Promises and only return the `id`
     * const promiseWithIdOnly = await prisma.promise.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PromiseUpdateManyAndReturnArgs>(args: SelectSubset<T, PromiseUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Promise.
     * @param {PromiseUpsertArgs} args - Arguments to update or create a Promise.
     * @example
     * // Update or create a Promise
     * const promise = await prisma.promise.upsert({
     *   create: {
     *     // ... data to create a Promise
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Promise we want to update
     *   }
     * })
     */
    upsert<T extends PromiseUpsertArgs>(args: SelectSubset<T, PromiseUpsertArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Promises.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseCountArgs} args - Arguments to filter Promises to count.
     * @example
     * // Count the number of Promises
     * const count = await prisma.promise.count({
     *   where: {
     *     // ... the filter for the Promises we want to count
     *   }
     * })
    **/
    count<T extends PromiseCountArgs>(
      args?: Subset<T, PromiseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromiseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Promise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PromiseAggregateArgs>(args: Subset<T, PromiseAggregateArgs>): Prisma.PrismaPromise<GetPromiseAggregateType<T>>

    /**
     * Group by Promise.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PromiseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromiseGroupByArgs['orderBy'] }
        : { orderBy?: PromiseGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PromiseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromiseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Promise model
   */
  readonly fields: PromiseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Promise.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromiseClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends CategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CategoryDefaultArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    occurrences<T extends Promise$occurrencesArgs<ExtArgs> = {}>(args?: Subset<T, Promise$occurrencesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Promise model
   */
  interface PromiseFieldRefs {
    readonly id: FieldRef<"Promise", 'Int'>
    readonly title: FieldRef<"Promise", 'String'>
    readonly description: FieldRef<"Promise", 'String'>
    readonly fullName: FieldRef<"Promise", 'String'>
    readonly gender: FieldRef<"Promise", 'String'>
    readonly nextOfKin: FieldRef<"Promise", 'String'>
    readonly address: FieldRef<"Promise", 'String'>
    readonly status: FieldRef<"Promise", 'PromiseStatus'>
    readonly priority: FieldRef<"Promise", 'PromisePriority'>
    readonly promiseType: FieldRef<"Promise", 'PromiseType'>
    readonly recurrenceFrequency: FieldRef<"Promise", 'RecurrenceFrequency'>
    readonly startDate: FieldRef<"Promise", 'DateTime'>
    readonly endDate: FieldRef<"Promise", 'DateTime'>
    readonly dailyDeadlineHour: FieldRef<"Promise", 'Int'>
    readonly dailyDeadlineMinute: FieldRef<"Promise", 'Int'>
    readonly gracePeriodMinutes: FieldRef<"Promise", 'Int'>
    readonly timeZone: FieldRef<"Promise", 'String'>
    readonly dueDate: FieldRef<"Promise", 'DateTime'>
    readonly completedAt: FieldRef<"Promise", 'DateTime'>
    readonly fulfilledCount: FieldRef<"Promise", 'Int'>
    readonly cancelledCount: FieldRef<"Promise", 'Int'>
    readonly notes: FieldRef<"Promise", 'String'>
    readonly createdAt: FieldRef<"Promise", 'DateTime'>
    readonly updatedAt: FieldRef<"Promise", 'DateTime'>
    readonly categoryId: FieldRef<"Promise", 'Int'>
    readonly userId: FieldRef<"Promise", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Promise findUnique
   */
  export type PromiseFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter, which Promise to fetch.
     */
    where: PromiseWhereUniqueInput
  }

  /**
   * Promise findUniqueOrThrow
   */
  export type PromiseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter, which Promise to fetch.
     */
    where: PromiseWhereUniqueInput
  }

  /**
   * Promise findFirst
   */
  export type PromiseFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter, which Promise to fetch.
     */
    where?: PromiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Promises to fetch.
     */
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Promises.
     */
    cursor?: PromiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Promises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Promises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Promises.
     */
    distinct?: PromiseScalarFieldEnum | PromiseScalarFieldEnum[]
  }

  /**
   * Promise findFirstOrThrow
   */
  export type PromiseFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter, which Promise to fetch.
     */
    where?: PromiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Promises to fetch.
     */
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Promises.
     */
    cursor?: PromiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Promises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Promises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Promises.
     */
    distinct?: PromiseScalarFieldEnum | PromiseScalarFieldEnum[]
  }

  /**
   * Promise findMany
   */
  export type PromiseFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter, which Promises to fetch.
     */
    where?: PromiseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Promises to fetch.
     */
    orderBy?: PromiseOrderByWithRelationInput | PromiseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Promises.
     */
    cursor?: PromiseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Promises from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Promises.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Promises.
     */
    distinct?: PromiseScalarFieldEnum | PromiseScalarFieldEnum[]
  }

  /**
   * Promise create
   */
  export type PromiseCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * The data needed to create a Promise.
     */
    data: XOR<PromiseCreateInput, PromiseUncheckedCreateInput>
  }

  /**
   * Promise createMany
   */
  export type PromiseCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Promises.
     */
    data: PromiseCreateManyInput | PromiseCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Promise createManyAndReturn
   */
  export type PromiseCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * The data used to create many Promises.
     */
    data: PromiseCreateManyInput | PromiseCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Promise update
   */
  export type PromiseUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * The data needed to update a Promise.
     */
    data: XOR<PromiseUpdateInput, PromiseUncheckedUpdateInput>
    /**
     * Choose, which Promise to update.
     */
    where: PromiseWhereUniqueInput
  }

  /**
   * Promise updateMany
   */
  export type PromiseUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Promises.
     */
    data: XOR<PromiseUpdateManyMutationInput, PromiseUncheckedUpdateManyInput>
    /**
     * Filter which Promises to update
     */
    where?: PromiseWhereInput
    /**
     * Limit how many Promises to update.
     */
    limit?: number
  }

  /**
   * Promise updateManyAndReturn
   */
  export type PromiseUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * The data used to update Promises.
     */
    data: XOR<PromiseUpdateManyMutationInput, PromiseUncheckedUpdateManyInput>
    /**
     * Filter which Promises to update
     */
    where?: PromiseWhereInput
    /**
     * Limit how many Promises to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Promise upsert
   */
  export type PromiseUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * The filter to search for the Promise to update in case it exists.
     */
    where: PromiseWhereUniqueInput
    /**
     * In case the Promise found by the `where` argument doesn't exist, create a new Promise with this data.
     */
    create: XOR<PromiseCreateInput, PromiseUncheckedCreateInput>
    /**
     * In case the Promise was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromiseUpdateInput, PromiseUncheckedUpdateInput>
  }

  /**
   * Promise delete
   */
  export type PromiseDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
    /**
     * Filter which Promise to delete.
     */
    where: PromiseWhereUniqueInput
  }

  /**
   * Promise deleteMany
   */
  export type PromiseDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Promises to delete
     */
    where?: PromiseWhereInput
    /**
     * Limit how many Promises to delete.
     */
    limit?: number
  }

  /**
   * Promise.occurrences
   */
  export type Promise$occurrencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    where?: PromiseOccurrenceWhereInput
    orderBy?: PromiseOccurrenceOrderByWithRelationInput | PromiseOccurrenceOrderByWithRelationInput[]
    cursor?: PromiseOccurrenceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PromiseOccurrenceScalarFieldEnum | PromiseOccurrenceScalarFieldEnum[]
  }

  /**
   * Promise without action
   */
  export type PromiseDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Promise
     */
    select?: PromiseSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Promise
     */
    omit?: PromiseOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseInclude<ExtArgs> | null
  }


  /**
   * Model PromiseOccurrence
   */

  export type AggregatePromiseOccurrence = {
    _count: PromiseOccurrenceCountAggregateOutputType | null
    _avg: PromiseOccurrenceAvgAggregateOutputType | null
    _sum: PromiseOccurrenceSumAggregateOutputType | null
    _min: PromiseOccurrenceMinAggregateOutputType | null
    _max: PromiseOccurrenceMaxAggregateOutputType | null
  }

  export type PromiseOccurrenceAvgAggregateOutputType = {
    id: number | null
    promiseId: number | null
  }

  export type PromiseOccurrenceSumAggregateOutputType = {
    id: number | null
    promiseId: number | null
  }

  export type PromiseOccurrenceMinAggregateOutputType = {
    id: number | null
    promiseId: number | null
    dueDate: Date | null
    status: $Enums.PromiseStatus | null
    deadlineAt: Date | null
    graceDeadline: Date | null
    completedAt: Date | null
    notes: string | null
    correctionReason: string | null
    correctedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PromiseOccurrenceMaxAggregateOutputType = {
    id: number | null
    promiseId: number | null
    dueDate: Date | null
    status: $Enums.PromiseStatus | null
    deadlineAt: Date | null
    graceDeadline: Date | null
    completedAt: Date | null
    notes: string | null
    correctionReason: string | null
    correctedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PromiseOccurrenceCountAggregateOutputType = {
    id: number
    promiseId: number
    dueDate: number
    status: number
    deadlineAt: number
    graceDeadline: number
    completedAt: number
    notes: number
    correctionReason: number
    correctedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PromiseOccurrenceAvgAggregateInputType = {
    id?: true
    promiseId?: true
  }

  export type PromiseOccurrenceSumAggregateInputType = {
    id?: true
    promiseId?: true
  }

  export type PromiseOccurrenceMinAggregateInputType = {
    id?: true
    promiseId?: true
    dueDate?: true
    status?: true
    deadlineAt?: true
    graceDeadline?: true
    completedAt?: true
    notes?: true
    correctionReason?: true
    correctedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PromiseOccurrenceMaxAggregateInputType = {
    id?: true
    promiseId?: true
    dueDate?: true
    status?: true
    deadlineAt?: true
    graceDeadline?: true
    completedAt?: true
    notes?: true
    correctionReason?: true
    correctedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PromiseOccurrenceCountAggregateInputType = {
    id?: true
    promiseId?: true
    dueDate?: true
    status?: true
    deadlineAt?: true
    graceDeadline?: true
    completedAt?: true
    notes?: true
    correctionReason?: true
    correctedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PromiseOccurrenceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromiseOccurrence to aggregate.
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromiseOccurrences to fetch.
     */
    orderBy?: PromiseOccurrenceOrderByWithRelationInput | PromiseOccurrenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PromiseOccurrenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromiseOccurrences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromiseOccurrences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PromiseOccurrences
    **/
    _count?: true | PromiseOccurrenceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PromiseOccurrenceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PromiseOccurrenceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PromiseOccurrenceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PromiseOccurrenceMaxAggregateInputType
  }

  export type GetPromiseOccurrenceAggregateType<T extends PromiseOccurrenceAggregateArgs> = {
        [P in keyof T & keyof AggregatePromiseOccurrence]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePromiseOccurrence[P]>
      : GetScalarType<T[P], AggregatePromiseOccurrence[P]>
  }




  export type PromiseOccurrenceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PromiseOccurrenceWhereInput
    orderBy?: PromiseOccurrenceOrderByWithAggregationInput | PromiseOccurrenceOrderByWithAggregationInput[]
    by: PromiseOccurrenceScalarFieldEnum[] | PromiseOccurrenceScalarFieldEnum
    having?: PromiseOccurrenceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PromiseOccurrenceCountAggregateInputType | true
    _avg?: PromiseOccurrenceAvgAggregateInputType
    _sum?: PromiseOccurrenceSumAggregateInputType
    _min?: PromiseOccurrenceMinAggregateInputType
    _max?: PromiseOccurrenceMaxAggregateInputType
  }

  export type PromiseOccurrenceGroupByOutputType = {
    id: number
    promiseId: number
    dueDate: Date
    status: $Enums.PromiseStatus
    deadlineAt: Date | null
    graceDeadline: Date | null
    completedAt: Date | null
    notes: string | null
    correctionReason: string | null
    correctedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: PromiseOccurrenceCountAggregateOutputType | null
    _avg: PromiseOccurrenceAvgAggregateOutputType | null
    _sum: PromiseOccurrenceSumAggregateOutputType | null
    _min: PromiseOccurrenceMinAggregateOutputType | null
    _max: PromiseOccurrenceMaxAggregateOutputType | null
  }

  type GetPromiseOccurrenceGroupByPayload<T extends PromiseOccurrenceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PromiseOccurrenceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PromiseOccurrenceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PromiseOccurrenceGroupByOutputType[P]>
            : GetScalarType<T[P], PromiseOccurrenceGroupByOutputType[P]>
        }
      >
    >


  export type PromiseOccurrenceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    promiseId?: boolean
    dueDate?: boolean
    status?: boolean
    deadlineAt?: boolean
    graceDeadline?: boolean
    completedAt?: boolean
    notes?: boolean
    correctionReason?: boolean
    correctedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promiseOccurrence"]>

  export type PromiseOccurrenceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    promiseId?: boolean
    dueDate?: boolean
    status?: boolean
    deadlineAt?: boolean
    graceDeadline?: boolean
    completedAt?: boolean
    notes?: boolean
    correctionReason?: boolean
    correctedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promiseOccurrence"]>

  export type PromiseOccurrenceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    promiseId?: boolean
    dueDate?: boolean
    status?: boolean
    deadlineAt?: boolean
    graceDeadline?: boolean
    completedAt?: boolean
    notes?: boolean
    correctionReason?: boolean
    correctedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["promiseOccurrence"]>

  export type PromiseOccurrenceSelectScalar = {
    id?: boolean
    promiseId?: boolean
    dueDate?: boolean
    status?: boolean
    deadlineAt?: boolean
    graceDeadline?: boolean
    completedAt?: boolean
    notes?: boolean
    correctionReason?: boolean
    correctedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PromiseOccurrenceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "promiseId" | "dueDate" | "status" | "deadlineAt" | "graceDeadline" | "completedAt" | "notes" | "correctionReason" | "correctedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["promiseOccurrence"]>
  export type PromiseOccurrenceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }
  export type PromiseOccurrenceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }
  export type PromiseOccurrenceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    promise?: boolean | PromiseDefaultArgs<ExtArgs>
  }

  export type $PromiseOccurrencePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PromiseOccurrence"
    objects: {
      promise: Prisma.$PromisePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      promiseId: number
      dueDate: Date
      status: $Enums.PromiseStatus
      deadlineAt: Date | null
      graceDeadline: Date | null
      completedAt: Date | null
      notes: string | null
      correctionReason: string | null
      correctedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["promiseOccurrence"]>
    composites: {}
  }

  type PromiseOccurrenceGetPayload<S extends boolean | null | undefined | PromiseOccurrenceDefaultArgs> = $Result.GetResult<Prisma.$PromiseOccurrencePayload, S>

  type PromiseOccurrenceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PromiseOccurrenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PromiseOccurrenceCountAggregateInputType | true
    }

  export interface PromiseOccurrenceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PromiseOccurrence'], meta: { name: 'PromiseOccurrence' } }
    /**
     * Find zero or one PromiseOccurrence that matches the filter.
     * @param {PromiseOccurrenceFindUniqueArgs} args - Arguments to find a PromiseOccurrence
     * @example
     * // Get one PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PromiseOccurrenceFindUniqueArgs>(args: SelectSubset<T, PromiseOccurrenceFindUniqueArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PromiseOccurrence that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PromiseOccurrenceFindUniqueOrThrowArgs} args - Arguments to find a PromiseOccurrence
     * @example
     * // Get one PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PromiseOccurrenceFindUniqueOrThrowArgs>(args: SelectSubset<T, PromiseOccurrenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PromiseOccurrence that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceFindFirstArgs} args - Arguments to find a PromiseOccurrence
     * @example
     * // Get one PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PromiseOccurrenceFindFirstArgs>(args?: SelectSubset<T, PromiseOccurrenceFindFirstArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PromiseOccurrence that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceFindFirstOrThrowArgs} args - Arguments to find a PromiseOccurrence
     * @example
     * // Get one PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PromiseOccurrenceFindFirstOrThrowArgs>(args?: SelectSubset<T, PromiseOccurrenceFindFirstOrThrowArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PromiseOccurrences that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PromiseOccurrences
     * const promiseOccurrences = await prisma.promiseOccurrence.findMany()
     * 
     * // Get first 10 PromiseOccurrences
     * const promiseOccurrences = await prisma.promiseOccurrence.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const promiseOccurrenceWithIdOnly = await prisma.promiseOccurrence.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PromiseOccurrenceFindManyArgs>(args?: SelectSubset<T, PromiseOccurrenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PromiseOccurrence.
     * @param {PromiseOccurrenceCreateArgs} args - Arguments to create a PromiseOccurrence.
     * @example
     * // Create one PromiseOccurrence
     * const PromiseOccurrence = await prisma.promiseOccurrence.create({
     *   data: {
     *     // ... data to create a PromiseOccurrence
     *   }
     * })
     * 
     */
    create<T extends PromiseOccurrenceCreateArgs>(args: SelectSubset<T, PromiseOccurrenceCreateArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PromiseOccurrences.
     * @param {PromiseOccurrenceCreateManyArgs} args - Arguments to create many PromiseOccurrences.
     * @example
     * // Create many PromiseOccurrences
     * const promiseOccurrence = await prisma.promiseOccurrence.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PromiseOccurrenceCreateManyArgs>(args?: SelectSubset<T, PromiseOccurrenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PromiseOccurrences and returns the data saved in the database.
     * @param {PromiseOccurrenceCreateManyAndReturnArgs} args - Arguments to create many PromiseOccurrences.
     * @example
     * // Create many PromiseOccurrences
     * const promiseOccurrence = await prisma.promiseOccurrence.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PromiseOccurrences and only return the `id`
     * const promiseOccurrenceWithIdOnly = await prisma.promiseOccurrence.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PromiseOccurrenceCreateManyAndReturnArgs>(args?: SelectSubset<T, PromiseOccurrenceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PromiseOccurrence.
     * @param {PromiseOccurrenceDeleteArgs} args - Arguments to delete one PromiseOccurrence.
     * @example
     * // Delete one PromiseOccurrence
     * const PromiseOccurrence = await prisma.promiseOccurrence.delete({
     *   where: {
     *     // ... filter to delete one PromiseOccurrence
     *   }
     * })
     * 
     */
    delete<T extends PromiseOccurrenceDeleteArgs>(args: SelectSubset<T, PromiseOccurrenceDeleteArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PromiseOccurrence.
     * @param {PromiseOccurrenceUpdateArgs} args - Arguments to update one PromiseOccurrence.
     * @example
     * // Update one PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PromiseOccurrenceUpdateArgs>(args: SelectSubset<T, PromiseOccurrenceUpdateArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PromiseOccurrences.
     * @param {PromiseOccurrenceDeleteManyArgs} args - Arguments to filter PromiseOccurrences to delete.
     * @example
     * // Delete a few PromiseOccurrences
     * const { count } = await prisma.promiseOccurrence.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PromiseOccurrenceDeleteManyArgs>(args?: SelectSubset<T, PromiseOccurrenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromiseOccurrences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PromiseOccurrences
     * const promiseOccurrence = await prisma.promiseOccurrence.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PromiseOccurrenceUpdateManyArgs>(args: SelectSubset<T, PromiseOccurrenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PromiseOccurrences and returns the data updated in the database.
     * @param {PromiseOccurrenceUpdateManyAndReturnArgs} args - Arguments to update many PromiseOccurrences.
     * @example
     * // Update many PromiseOccurrences
     * const promiseOccurrence = await prisma.promiseOccurrence.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PromiseOccurrences and only return the `id`
     * const promiseOccurrenceWithIdOnly = await prisma.promiseOccurrence.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PromiseOccurrenceUpdateManyAndReturnArgs>(args: SelectSubset<T, PromiseOccurrenceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PromiseOccurrence.
     * @param {PromiseOccurrenceUpsertArgs} args - Arguments to update or create a PromiseOccurrence.
     * @example
     * // Update or create a PromiseOccurrence
     * const promiseOccurrence = await prisma.promiseOccurrence.upsert({
     *   create: {
     *     // ... data to create a PromiseOccurrence
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PromiseOccurrence we want to update
     *   }
     * })
     */
    upsert<T extends PromiseOccurrenceUpsertArgs>(args: SelectSubset<T, PromiseOccurrenceUpsertArgs<ExtArgs>>): Prisma__PromiseOccurrenceClient<$Result.GetResult<Prisma.$PromiseOccurrencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PromiseOccurrences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceCountArgs} args - Arguments to filter PromiseOccurrences to count.
     * @example
     * // Count the number of PromiseOccurrences
     * const count = await prisma.promiseOccurrence.count({
     *   where: {
     *     // ... the filter for the PromiseOccurrences we want to count
     *   }
     * })
    **/
    count<T extends PromiseOccurrenceCountArgs>(
      args?: Subset<T, PromiseOccurrenceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PromiseOccurrenceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PromiseOccurrence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PromiseOccurrenceAggregateArgs>(args: Subset<T, PromiseOccurrenceAggregateArgs>): Prisma.PrismaPromise<GetPromiseOccurrenceAggregateType<T>>

    /**
     * Group by PromiseOccurrence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PromiseOccurrenceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PromiseOccurrenceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PromiseOccurrenceGroupByArgs['orderBy'] }
        : { orderBy?: PromiseOccurrenceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PromiseOccurrenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPromiseOccurrenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PromiseOccurrence model
   */
  readonly fields: PromiseOccurrenceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PromiseOccurrence.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PromiseOccurrenceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    promise<T extends PromiseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PromiseDefaultArgs<ExtArgs>>): Prisma__PromiseClient<$Result.GetResult<Prisma.$PromisePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PromiseOccurrence model
   */
  interface PromiseOccurrenceFieldRefs {
    readonly id: FieldRef<"PromiseOccurrence", 'Int'>
    readonly promiseId: FieldRef<"PromiseOccurrence", 'Int'>
    readonly dueDate: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly status: FieldRef<"PromiseOccurrence", 'PromiseStatus'>
    readonly deadlineAt: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly graceDeadline: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly completedAt: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly notes: FieldRef<"PromiseOccurrence", 'String'>
    readonly correctionReason: FieldRef<"PromiseOccurrence", 'String'>
    readonly correctedAt: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly createdAt: FieldRef<"PromiseOccurrence", 'DateTime'>
    readonly updatedAt: FieldRef<"PromiseOccurrence", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PromiseOccurrence findUnique
   */
  export type PromiseOccurrenceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter, which PromiseOccurrence to fetch.
     */
    where: PromiseOccurrenceWhereUniqueInput
  }

  /**
   * PromiseOccurrence findUniqueOrThrow
   */
  export type PromiseOccurrenceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter, which PromiseOccurrence to fetch.
     */
    where: PromiseOccurrenceWhereUniqueInput
  }

  /**
   * PromiseOccurrence findFirst
   */
  export type PromiseOccurrenceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter, which PromiseOccurrence to fetch.
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromiseOccurrences to fetch.
     */
    orderBy?: PromiseOccurrenceOrderByWithRelationInput | PromiseOccurrenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromiseOccurrences.
     */
    cursor?: PromiseOccurrenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromiseOccurrences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromiseOccurrences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromiseOccurrences.
     */
    distinct?: PromiseOccurrenceScalarFieldEnum | PromiseOccurrenceScalarFieldEnum[]
  }

  /**
   * PromiseOccurrence findFirstOrThrow
   */
  export type PromiseOccurrenceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter, which PromiseOccurrence to fetch.
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromiseOccurrences to fetch.
     */
    orderBy?: PromiseOccurrenceOrderByWithRelationInput | PromiseOccurrenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PromiseOccurrences.
     */
    cursor?: PromiseOccurrenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromiseOccurrences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromiseOccurrences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromiseOccurrences.
     */
    distinct?: PromiseOccurrenceScalarFieldEnum | PromiseOccurrenceScalarFieldEnum[]
  }

  /**
   * PromiseOccurrence findMany
   */
  export type PromiseOccurrenceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter, which PromiseOccurrences to fetch.
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PromiseOccurrences to fetch.
     */
    orderBy?: PromiseOccurrenceOrderByWithRelationInput | PromiseOccurrenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PromiseOccurrences.
     */
    cursor?: PromiseOccurrenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PromiseOccurrences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PromiseOccurrences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PromiseOccurrences.
     */
    distinct?: PromiseOccurrenceScalarFieldEnum | PromiseOccurrenceScalarFieldEnum[]
  }

  /**
   * PromiseOccurrence create
   */
  export type PromiseOccurrenceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * The data needed to create a PromiseOccurrence.
     */
    data: XOR<PromiseOccurrenceCreateInput, PromiseOccurrenceUncheckedCreateInput>
  }

  /**
   * PromiseOccurrence createMany
   */
  export type PromiseOccurrenceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PromiseOccurrences.
     */
    data: PromiseOccurrenceCreateManyInput | PromiseOccurrenceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PromiseOccurrence createManyAndReturn
   */
  export type PromiseOccurrenceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * The data used to create many PromiseOccurrences.
     */
    data: PromiseOccurrenceCreateManyInput | PromiseOccurrenceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PromiseOccurrence update
   */
  export type PromiseOccurrenceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * The data needed to update a PromiseOccurrence.
     */
    data: XOR<PromiseOccurrenceUpdateInput, PromiseOccurrenceUncheckedUpdateInput>
    /**
     * Choose, which PromiseOccurrence to update.
     */
    where: PromiseOccurrenceWhereUniqueInput
  }

  /**
   * PromiseOccurrence updateMany
   */
  export type PromiseOccurrenceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PromiseOccurrences.
     */
    data: XOR<PromiseOccurrenceUpdateManyMutationInput, PromiseOccurrenceUncheckedUpdateManyInput>
    /**
     * Filter which PromiseOccurrences to update
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * Limit how many PromiseOccurrences to update.
     */
    limit?: number
  }

  /**
   * PromiseOccurrence updateManyAndReturn
   */
  export type PromiseOccurrenceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * The data used to update PromiseOccurrences.
     */
    data: XOR<PromiseOccurrenceUpdateManyMutationInput, PromiseOccurrenceUncheckedUpdateManyInput>
    /**
     * Filter which PromiseOccurrences to update
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * Limit how many PromiseOccurrences to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PromiseOccurrence upsert
   */
  export type PromiseOccurrenceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * The filter to search for the PromiseOccurrence to update in case it exists.
     */
    where: PromiseOccurrenceWhereUniqueInput
    /**
     * In case the PromiseOccurrence found by the `where` argument doesn't exist, create a new PromiseOccurrence with this data.
     */
    create: XOR<PromiseOccurrenceCreateInput, PromiseOccurrenceUncheckedCreateInput>
    /**
     * In case the PromiseOccurrence was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PromiseOccurrenceUpdateInput, PromiseOccurrenceUncheckedUpdateInput>
  }

  /**
   * PromiseOccurrence delete
   */
  export type PromiseOccurrenceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
    /**
     * Filter which PromiseOccurrence to delete.
     */
    where: PromiseOccurrenceWhereUniqueInput
  }

  /**
   * PromiseOccurrence deleteMany
   */
  export type PromiseOccurrenceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PromiseOccurrences to delete
     */
    where?: PromiseOccurrenceWhereInput
    /**
     * Limit how many PromiseOccurrences to delete.
     */
    limit?: number
  }

  /**
   * PromiseOccurrence without action
   */
  export type PromiseOccurrenceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PromiseOccurrence
     */
    select?: PromiseOccurrenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PromiseOccurrence
     */
    omit?: PromiseOccurrenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PromiseOccurrenceInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    isAdmin: 'isAdmin',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const UserTokenScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    createdAt: 'createdAt',
    expiresAt: 'expiresAt',
    updatedAt: 'updatedAt'
  };

  export type UserTokenScalarFieldEnum = (typeof UserTokenScalarFieldEnum)[keyof typeof UserTokenScalarFieldEnum]


  export const ProfileScalarFieldEnum: {
    id: 'id',
    bio: 'bio',
    fullName: 'fullName',
    phoneNumber: 'phoneNumber',
    profileImage: 'profileImage',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    userId: 'userId'
  };

  export type ProfileScalarFieldEnum = (typeof ProfileScalarFieldEnum)[keyof typeof ProfileScalarFieldEnum]


  export const CategoryScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum]


  export const PromiseScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    fullName: 'fullName',
    gender: 'gender',
    nextOfKin: 'nextOfKin',
    address: 'address',
    status: 'status',
    priority: 'priority',
    promiseType: 'promiseType',
    recurrenceFrequency: 'recurrenceFrequency',
    startDate: 'startDate',
    endDate: 'endDate',
    dailyDeadlineHour: 'dailyDeadlineHour',
    dailyDeadlineMinute: 'dailyDeadlineMinute',
    gracePeriodMinutes: 'gracePeriodMinutes',
    timeZone: 'timeZone',
    dueDate: 'dueDate',
    completedAt: 'completedAt',
    fulfilledCount: 'fulfilledCount',
    cancelledCount: 'cancelledCount',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    categoryId: 'categoryId',
    userId: 'userId'
  };

  export type PromiseScalarFieldEnum = (typeof PromiseScalarFieldEnum)[keyof typeof PromiseScalarFieldEnum]


  export const PromiseOccurrenceScalarFieldEnum: {
    id: 'id',
    promiseId: 'promiseId',
    dueDate: 'dueDate',
    status: 'status',
    deadlineAt: 'deadlineAt',
    graceDeadline: 'graceDeadline',
    completedAt: 'completedAt',
    notes: 'notes',
    correctionReason: 'correctionReason',
    correctedAt: 'correctedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PromiseOccurrenceScalarFieldEnum = (typeof PromiseOccurrenceScalarFieldEnum)[keyof typeof PromiseOccurrenceScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'PromiseStatus'
   */
  export type EnumPromiseStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromiseStatus'>
    


  /**
   * Reference to a field of type 'PromiseStatus[]'
   */
  export type ListEnumPromiseStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromiseStatus[]'>
    


  /**
   * Reference to a field of type 'PromisePriority'
   */
  export type EnumPromisePriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromisePriority'>
    


  /**
   * Reference to a field of type 'PromisePriority[]'
   */
  export type ListEnumPromisePriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromisePriority[]'>
    


  /**
   * Reference to a field of type 'PromiseType'
   */
  export type EnumPromiseTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromiseType'>
    


  /**
   * Reference to a field of type 'PromiseType[]'
   */
  export type ListEnumPromiseTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PromiseType[]'>
    


  /**
   * Reference to a field of type 'RecurrenceFrequency'
   */
  export type EnumRecurrenceFrequencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RecurrenceFrequency'>
    


  /**
   * Reference to a field of type 'RecurrenceFrequency[]'
   */
  export type ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RecurrenceFrequency[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    name?: StringNullableFilter<"User"> | string | null
    email?: StringFilter<"User"> | string
    password?: StringNullableFilter<"User"> | string | null
    isAdmin?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    profile?: XOR<ProfileNullableScalarRelationFilter, ProfileWhereInput> | null
    promises?: PromiseListRelationFilter
    userTokens?: UserTokenListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    isAdmin?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    profile?: ProfileOrderByWithRelationInput
    promises?: PromiseOrderByRelationAggregateInput
    userTokens?: UserTokenOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringNullableFilter<"User"> | string | null
    password?: StringNullableFilter<"User"> | string | null
    isAdmin?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeNullableFilter<"User"> | Date | string | null
    profile?: XOR<ProfileNullableScalarRelationFilter, ProfileWhereInput> | null
    promises?: PromiseListRelationFilter
    userTokens?: UserTokenListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    isAdmin?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    name?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringNullableWithAggregatesFilter<"User"> | string | null
    isAdmin?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeNullableWithAggregatesFilter<"User"> | Date | string | null
  }

  export type UserTokenWhereInput = {
    AND?: UserTokenWhereInput | UserTokenWhereInput[]
    OR?: UserTokenWhereInput[]
    NOT?: UserTokenWhereInput | UserTokenWhereInput[]
    id?: IntFilter<"UserToken"> | number
    token?: StringFilter<"UserToken"> | string
    userId?: IntFilter<"UserToken"> | number
    createdAt?: DateTimeFilter<"UserToken"> | Date | string
    expiresAt?: DateTimeFilter<"UserToken"> | Date | string
    updatedAt?: DateTimeNullableFilter<"UserToken"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type UserTokenOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type UserTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    token?: string
    AND?: UserTokenWhereInput | UserTokenWhereInput[]
    OR?: UserTokenWhereInput[]
    NOT?: UserTokenWhereInput | UserTokenWhereInput[]
    userId?: IntFilter<"UserToken"> | number
    createdAt?: DateTimeFilter<"UserToken"> | Date | string
    expiresAt?: DateTimeFilter<"UserToken"> | Date | string
    updatedAt?: DateTimeNullableFilter<"UserToken"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token">

  export type UserTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    _count?: UserTokenCountOrderByAggregateInput
    _avg?: UserTokenAvgOrderByAggregateInput
    _max?: UserTokenMaxOrderByAggregateInput
    _min?: UserTokenMinOrderByAggregateInput
    _sum?: UserTokenSumOrderByAggregateInput
  }

  export type UserTokenScalarWhereWithAggregatesInput = {
    AND?: UserTokenScalarWhereWithAggregatesInput | UserTokenScalarWhereWithAggregatesInput[]
    OR?: UserTokenScalarWhereWithAggregatesInput[]
    NOT?: UserTokenScalarWhereWithAggregatesInput | UserTokenScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"UserToken"> | number
    token?: StringWithAggregatesFilter<"UserToken"> | string
    userId?: IntWithAggregatesFilter<"UserToken"> | number
    createdAt?: DateTimeWithAggregatesFilter<"UserToken"> | Date | string
    expiresAt?: DateTimeWithAggregatesFilter<"UserToken"> | Date | string
    updatedAt?: DateTimeNullableWithAggregatesFilter<"UserToken"> | Date | string | null
  }

  export type ProfileWhereInput = {
    AND?: ProfileWhereInput | ProfileWhereInput[]
    OR?: ProfileWhereInput[]
    NOT?: ProfileWhereInput | ProfileWhereInput[]
    id?: IntFilter<"Profile"> | number
    bio?: StringNullableFilter<"Profile"> | string | null
    fullName?: StringNullableFilter<"Profile"> | string | null
    phoneNumber?: StringNullableFilter<"Profile"> | string | null
    profileImage?: StringNullableFilter<"Profile"> | string | null
    createdAt?: DateTimeFilter<"Profile"> | Date | string
    updatedAt?: DateTimeNullableFilter<"Profile"> | Date | string | null
    userId?: IntFilter<"Profile"> | number
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ProfileOrderByWithRelationInput = {
    id?: SortOrder
    bio?: SortOrderInput | SortOrder
    fullName?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    profileImage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    userId?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ProfileWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    userId?: number
    AND?: ProfileWhereInput | ProfileWhereInput[]
    OR?: ProfileWhereInput[]
    NOT?: ProfileWhereInput | ProfileWhereInput[]
    bio?: StringNullableFilter<"Profile"> | string | null
    fullName?: StringNullableFilter<"Profile"> | string | null
    phoneNumber?: StringNullableFilter<"Profile"> | string | null
    profileImage?: StringNullableFilter<"Profile"> | string | null
    createdAt?: DateTimeFilter<"Profile"> | Date | string
    updatedAt?: DateTimeNullableFilter<"Profile"> | Date | string | null
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "userId">

  export type ProfileOrderByWithAggregationInput = {
    id?: SortOrder
    bio?: SortOrderInput | SortOrder
    fullName?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    profileImage?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    userId?: SortOrder
    _count?: ProfileCountOrderByAggregateInput
    _avg?: ProfileAvgOrderByAggregateInput
    _max?: ProfileMaxOrderByAggregateInput
    _min?: ProfileMinOrderByAggregateInput
    _sum?: ProfileSumOrderByAggregateInput
  }

  export type ProfileScalarWhereWithAggregatesInput = {
    AND?: ProfileScalarWhereWithAggregatesInput | ProfileScalarWhereWithAggregatesInput[]
    OR?: ProfileScalarWhereWithAggregatesInput[]
    NOT?: ProfileScalarWhereWithAggregatesInput | ProfileScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Profile"> | number
    bio?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    fullName?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    phoneNumber?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    profileImage?: StringNullableWithAggregatesFilter<"Profile"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Profile"> | Date | string
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Profile"> | Date | string | null
    userId?: IntWithAggregatesFilter<"Profile"> | number
  }

  export type CategoryWhereInput = {
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    id?: IntFilter<"Category"> | number
    name?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeNullableFilter<"Category"> | Date | string | null
    promises?: PromiseListRelationFilter
  }

  export type CategoryOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    promises?: PromiseOrderByRelationAggregateInput
  }

  export type CategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    name?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeNullableFilter<"Category"> | Date | string | null
    promises?: PromiseListRelationFilter
  }, "id">

  export type CategoryOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrderInput | SortOrder
    _count?: CategoryCountOrderByAggregateInput
    _avg?: CategoryAvgOrderByAggregateInput
    _max?: CategoryMaxOrderByAggregateInput
    _min?: CategoryMinOrderByAggregateInput
    _sum?: CategorySumOrderByAggregateInput
  }

  export type CategoryScalarWhereWithAggregatesInput = {
    AND?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    OR?: CategoryScalarWhereWithAggregatesInput[]
    NOT?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Category"> | number
    name?: StringWithAggregatesFilter<"Category"> | string
    description?: StringNullableWithAggregatesFilter<"Category"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
    updatedAt?: DateTimeNullableWithAggregatesFilter<"Category"> | Date | string | null
  }

  export type PromiseWhereInput = {
    AND?: PromiseWhereInput | PromiseWhereInput[]
    OR?: PromiseWhereInput[]
    NOT?: PromiseWhereInput | PromiseWhereInput[]
    id?: IntFilter<"Promise"> | number
    title?: StringFilter<"Promise"> | string
    description?: StringNullableFilter<"Promise"> | string | null
    fullName?: StringFilter<"Promise"> | string
    gender?: StringFilter<"Promise"> | string
    nextOfKin?: StringNullableFilter<"Promise"> | string | null
    address?: StringNullableFilter<"Promise"> | string | null
    status?: EnumPromiseStatusFilter<"Promise"> | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFilter<"Promise"> | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFilter<"Promise"> | $Enums.PromiseType
    recurrenceFrequency?: EnumRecurrenceFrequencyNullableFilter<"Promise"> | $Enums.RecurrenceFrequency | null
    startDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    dailyDeadlineHour?: IntNullableFilter<"Promise"> | number | null
    dailyDeadlineMinute?: IntNullableFilter<"Promise"> | number | null
    gracePeriodMinutes?: IntFilter<"Promise"> | number
    timeZone?: StringFilter<"Promise"> | string
    dueDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Promise"> | Date | string | null
    fulfilledCount?: IntFilter<"Promise"> | number
    cancelledCount?: IntFilter<"Promise"> | number
    notes?: StringNullableFilter<"Promise"> | string | null
    createdAt?: DateTimeFilter<"Promise"> | Date | string
    updatedAt?: DateTimeFilter<"Promise"> | Date | string
    categoryId?: IntFilter<"Promise"> | number
    userId?: IntFilter<"Promise"> | number
    category?: XOR<CategoryScalarRelationFilter, CategoryWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    occurrences?: PromiseOccurrenceListRelationFilter
  }

  export type PromiseOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    fullName?: SortOrder
    gender?: SortOrder
    nextOfKin?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    promiseType?: SortOrder
    recurrenceFrequency?: SortOrderInput | SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    dailyDeadlineHour?: SortOrderInput | SortOrder
    dailyDeadlineMinute?: SortOrderInput | SortOrder
    gracePeriodMinutes?: SortOrder
    timeZone?: SortOrder
    dueDate?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
    category?: CategoryOrderByWithRelationInput
    user?: UserOrderByWithRelationInput
    occurrences?: PromiseOccurrenceOrderByRelationAggregateInput
  }

  export type PromiseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: PromiseWhereInput | PromiseWhereInput[]
    OR?: PromiseWhereInput[]
    NOT?: PromiseWhereInput | PromiseWhereInput[]
    title?: StringFilter<"Promise"> | string
    description?: StringNullableFilter<"Promise"> | string | null
    fullName?: StringFilter<"Promise"> | string
    gender?: StringFilter<"Promise"> | string
    nextOfKin?: StringNullableFilter<"Promise"> | string | null
    address?: StringNullableFilter<"Promise"> | string | null
    status?: EnumPromiseStatusFilter<"Promise"> | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFilter<"Promise"> | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFilter<"Promise"> | $Enums.PromiseType
    recurrenceFrequency?: EnumRecurrenceFrequencyNullableFilter<"Promise"> | $Enums.RecurrenceFrequency | null
    startDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    dailyDeadlineHour?: IntNullableFilter<"Promise"> | number | null
    dailyDeadlineMinute?: IntNullableFilter<"Promise"> | number | null
    gracePeriodMinutes?: IntFilter<"Promise"> | number
    timeZone?: StringFilter<"Promise"> | string
    dueDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Promise"> | Date | string | null
    fulfilledCount?: IntFilter<"Promise"> | number
    cancelledCount?: IntFilter<"Promise"> | number
    notes?: StringNullableFilter<"Promise"> | string | null
    createdAt?: DateTimeFilter<"Promise"> | Date | string
    updatedAt?: DateTimeFilter<"Promise"> | Date | string
    categoryId?: IntFilter<"Promise"> | number
    userId?: IntFilter<"Promise"> | number
    category?: XOR<CategoryScalarRelationFilter, CategoryWhereInput>
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    occurrences?: PromiseOccurrenceListRelationFilter
  }, "id">

  export type PromiseOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    fullName?: SortOrder
    gender?: SortOrder
    nextOfKin?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    status?: SortOrder
    priority?: SortOrder
    promiseType?: SortOrder
    recurrenceFrequency?: SortOrderInput | SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    dailyDeadlineHour?: SortOrderInput | SortOrder
    dailyDeadlineMinute?: SortOrderInput | SortOrder
    gracePeriodMinutes?: SortOrder
    timeZone?: SortOrder
    dueDate?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    notes?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
    _count?: PromiseCountOrderByAggregateInput
    _avg?: PromiseAvgOrderByAggregateInput
    _max?: PromiseMaxOrderByAggregateInput
    _min?: PromiseMinOrderByAggregateInput
    _sum?: PromiseSumOrderByAggregateInput
  }

  export type PromiseScalarWhereWithAggregatesInput = {
    AND?: PromiseScalarWhereWithAggregatesInput | PromiseScalarWhereWithAggregatesInput[]
    OR?: PromiseScalarWhereWithAggregatesInput[]
    NOT?: PromiseScalarWhereWithAggregatesInput | PromiseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Promise"> | number
    title?: StringWithAggregatesFilter<"Promise"> | string
    description?: StringNullableWithAggregatesFilter<"Promise"> | string | null
    fullName?: StringWithAggregatesFilter<"Promise"> | string
    gender?: StringWithAggregatesFilter<"Promise"> | string
    nextOfKin?: StringNullableWithAggregatesFilter<"Promise"> | string | null
    address?: StringNullableWithAggregatesFilter<"Promise"> | string | null
    status?: EnumPromiseStatusWithAggregatesFilter<"Promise"> | $Enums.PromiseStatus
    priority?: EnumPromisePriorityWithAggregatesFilter<"Promise"> | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeWithAggregatesFilter<"Promise"> | $Enums.PromiseType
    recurrenceFrequency?: EnumRecurrenceFrequencyNullableWithAggregatesFilter<"Promise"> | $Enums.RecurrenceFrequency | null
    startDate?: DateTimeNullableWithAggregatesFilter<"Promise"> | Date | string | null
    endDate?: DateTimeNullableWithAggregatesFilter<"Promise"> | Date | string | null
    dailyDeadlineHour?: IntNullableWithAggregatesFilter<"Promise"> | number | null
    dailyDeadlineMinute?: IntNullableWithAggregatesFilter<"Promise"> | number | null
    gracePeriodMinutes?: IntWithAggregatesFilter<"Promise"> | number
    timeZone?: StringWithAggregatesFilter<"Promise"> | string
    dueDate?: DateTimeNullableWithAggregatesFilter<"Promise"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"Promise"> | Date | string | null
    fulfilledCount?: IntWithAggregatesFilter<"Promise"> | number
    cancelledCount?: IntWithAggregatesFilter<"Promise"> | number
    notes?: StringNullableWithAggregatesFilter<"Promise"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Promise"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Promise"> | Date | string
    categoryId?: IntWithAggregatesFilter<"Promise"> | number
    userId?: IntWithAggregatesFilter<"Promise"> | number
  }

  export type PromiseOccurrenceWhereInput = {
    AND?: PromiseOccurrenceWhereInput | PromiseOccurrenceWhereInput[]
    OR?: PromiseOccurrenceWhereInput[]
    NOT?: PromiseOccurrenceWhereInput | PromiseOccurrenceWhereInput[]
    id?: IntFilter<"PromiseOccurrence"> | number
    promiseId?: IntFilter<"PromiseOccurrence"> | number
    dueDate?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    status?: EnumPromiseStatusFilter<"PromiseOccurrence"> | $Enums.PromiseStatus
    deadlineAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    graceDeadline?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    notes?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctionReason?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    createdAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    updatedAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    promise?: XOR<PromiseScalarRelationFilter, PromiseWhereInput>
  }

  export type PromiseOccurrenceOrderByWithRelationInput = {
    id?: SortOrder
    promiseId?: SortOrder
    dueDate?: SortOrder
    status?: SortOrder
    deadlineAt?: SortOrderInput | SortOrder
    graceDeadline?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    correctionReason?: SortOrderInput | SortOrder
    correctedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    promise?: PromiseOrderByWithRelationInput
  }

  export type PromiseOccurrenceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    promiseId_dueDate?: PromiseOccurrencePromiseIdDueDateCompoundUniqueInput
    AND?: PromiseOccurrenceWhereInput | PromiseOccurrenceWhereInput[]
    OR?: PromiseOccurrenceWhereInput[]
    NOT?: PromiseOccurrenceWhereInput | PromiseOccurrenceWhereInput[]
    promiseId?: IntFilter<"PromiseOccurrence"> | number
    dueDate?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    status?: EnumPromiseStatusFilter<"PromiseOccurrence"> | $Enums.PromiseStatus
    deadlineAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    graceDeadline?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    notes?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctionReason?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    createdAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    updatedAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    promise?: XOR<PromiseScalarRelationFilter, PromiseWhereInput>
  }, "id" | "promiseId_dueDate">

  export type PromiseOccurrenceOrderByWithAggregationInput = {
    id?: SortOrder
    promiseId?: SortOrder
    dueDate?: SortOrder
    status?: SortOrder
    deadlineAt?: SortOrderInput | SortOrder
    graceDeadline?: SortOrderInput | SortOrder
    completedAt?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    correctionReason?: SortOrderInput | SortOrder
    correctedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PromiseOccurrenceCountOrderByAggregateInput
    _avg?: PromiseOccurrenceAvgOrderByAggregateInput
    _max?: PromiseOccurrenceMaxOrderByAggregateInput
    _min?: PromiseOccurrenceMinOrderByAggregateInput
    _sum?: PromiseOccurrenceSumOrderByAggregateInput
  }

  export type PromiseOccurrenceScalarWhereWithAggregatesInput = {
    AND?: PromiseOccurrenceScalarWhereWithAggregatesInput | PromiseOccurrenceScalarWhereWithAggregatesInput[]
    OR?: PromiseOccurrenceScalarWhereWithAggregatesInput[]
    NOT?: PromiseOccurrenceScalarWhereWithAggregatesInput | PromiseOccurrenceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PromiseOccurrence"> | number
    promiseId?: IntWithAggregatesFilter<"PromiseOccurrence"> | number
    dueDate?: DateTimeWithAggregatesFilter<"PromiseOccurrence"> | Date | string
    status?: EnumPromiseStatusWithAggregatesFilter<"PromiseOccurrence"> | $Enums.PromiseStatus
    deadlineAt?: DateTimeNullableWithAggregatesFilter<"PromiseOccurrence"> | Date | string | null
    graceDeadline?: DateTimeNullableWithAggregatesFilter<"PromiseOccurrence"> | Date | string | null
    completedAt?: DateTimeNullableWithAggregatesFilter<"PromiseOccurrence"> | Date | string | null
    notes?: StringNullableWithAggregatesFilter<"PromiseOccurrence"> | string | null
    correctionReason?: StringNullableWithAggregatesFilter<"PromiseOccurrence"> | string | null
    correctedAt?: DateTimeNullableWithAggregatesFilter<"PromiseOccurrence"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PromiseOccurrence"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"PromiseOccurrence"> | Date | string
  }

  export type UserCreateInput = {
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileCreateNestedOneWithoutUserInput
    promises?: PromiseCreateNestedManyWithoutUserInput
    userTokens?: UserTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    promises?: PromiseUncheckedCreateNestedManyWithoutUserInput
    userTokens?: UserTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUpdateOneWithoutUserNestedInput
    promises?: PromiseUpdateManyWithoutUserNestedInput
    userTokens?: UserTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    promises?: PromiseUncheckedUpdateManyWithoutUserNestedInput
    userTokens?: UserTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type UserUpdateManyMutationInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserTokenCreateInput = {
    token: string
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
    user: UserCreateNestedOneWithoutUserTokensInput
  }

  export type UserTokenUncheckedCreateInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type UserTokenUpdateInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutUserTokensNestedInput
  }

  export type UserTokenUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserTokenCreateManyInput = {
    id?: number
    token: string
    userId: number
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type UserTokenUpdateManyMutationInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserTokenUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    userId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProfileCreateInput = {
    bio?: string | null
    fullName?: string | null
    phoneNumber?: string | null
    profileImage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
    user: UserCreateNestedOneWithoutProfileInput
  }

  export type ProfileUncheckedCreateInput = {
    id?: number
    bio?: string | null
    fullName?: string | null
    phoneNumber?: string | null
    profileImage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
    userId: number
  }

  export type ProfileUpdateInput = {
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    user?: UserUpdateOneRequiredWithoutProfileNestedInput
  }

  export type ProfileUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type ProfileCreateManyInput = {
    id?: number
    bio?: string | null
    fullName?: string | null
    phoneNumber?: string | null
    profileImage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
    userId: number
  }

  export type ProfileUpdateManyMutationInput = {
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProfileUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type CategoryCreateInput = {
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
    promises?: PromiseCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
    promises?: PromiseUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    promises?: PromiseUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    promises?: PromiseUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryCreateManyInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type CategoryUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PromiseCreateInput = {
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category: CategoryCreateNestedOneWithoutPromisesInput
    user: UserCreateNestedOneWithoutPromisesInput
    occurrences?: PromiseOccurrenceCreateNestedManyWithoutPromiseInput
  }

  export type PromiseUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId: number
    userId: number
    occurrences?: PromiseOccurrenceUncheckedCreateNestedManyWithoutPromiseInput
  }

  export type PromiseUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneRequiredWithoutPromisesNestedInput
    user?: UserUpdateOneRequiredWithoutPromisesNestedInput
    occurrences?: PromiseOccurrenceUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    occurrences?: PromiseOccurrenceUncheckedUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId: number
    userId: number
  }

  export type PromiseUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromiseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type PromiseOccurrenceCreateInput = {
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    promise: PromiseCreateNestedOneWithoutOccurrencesInput
  }

  export type PromiseOccurrenceUncheckedCreateInput = {
    id?: number
    promiseId: number
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromiseOccurrenceUpdateInput = {
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    promise?: PromiseUpdateOneRequiredWithoutOccurrencesNestedInput
  }

  export type PromiseOccurrenceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    promiseId?: IntFieldUpdateOperationsInput | number
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromiseOccurrenceCreateManyInput = {
    id?: number
    promiseId: number
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromiseOccurrenceUpdateManyMutationInput = {
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromiseOccurrenceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    promiseId?: IntFieldUpdateOperationsInput | number
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type ProfileNullableScalarRelationFilter = {
    is?: ProfileWhereInput | null
    isNot?: ProfileWhereInput | null
  }

  export type PromiseListRelationFilter = {
    every?: PromiseWhereInput
    some?: PromiseWhereInput
    none?: PromiseWhereInput
  }

  export type UserTokenListRelationFilter = {
    every?: UserTokenWhereInput
    some?: UserTokenWhereInput
    none?: UserTokenWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PromiseOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    isAdmin?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    isAdmin?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    isAdmin?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type UserTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserTokenAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type UserTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    createdAt?: SortOrder
    expiresAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserTokenSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type ProfileCountOrderByAggregateInput = {
    id?: SortOrder
    bio?: SortOrder
    fullName?: SortOrder
    phoneNumber?: SortOrder
    profileImage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type ProfileAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type ProfileMaxOrderByAggregateInput = {
    id?: SortOrder
    bio?: SortOrder
    fullName?: SortOrder
    phoneNumber?: SortOrder
    profileImage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type ProfileMinOrderByAggregateInput = {
    id?: SortOrder
    bio?: SortOrder
    fullName?: SortOrder
    phoneNumber?: SortOrder
    profileImage?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    userId?: SortOrder
  }

  export type ProfileSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
  }

  export type CategoryCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategorySumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type EnumPromiseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseStatus | EnumPromiseStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseStatusFilter<$PrismaModel> | $Enums.PromiseStatus
  }

  export type EnumPromisePriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.PromisePriority | EnumPromisePriorityFieldRefInput<$PrismaModel>
    in?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumPromisePriorityFilter<$PrismaModel> | $Enums.PromisePriority
  }

  export type EnumPromiseTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseType | EnumPromiseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseTypeFilter<$PrismaModel> | $Enums.PromiseType
  }

  export type EnumRecurrenceFrequencyNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.RecurrenceFrequency | EnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    in?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel> | $Enums.RecurrenceFrequency | null
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type CategoryScalarRelationFilter = {
    is?: CategoryWhereInput
    isNot?: CategoryWhereInput
  }

  export type PromiseOccurrenceListRelationFilter = {
    every?: PromiseOccurrenceWhereInput
    some?: PromiseOccurrenceWhereInput
    none?: PromiseOccurrenceWhereInput
  }

  export type PromiseOccurrenceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PromiseCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    gender?: SortOrder
    nextOfKin?: SortOrder
    address?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    promiseType?: SortOrder
    recurrenceFrequency?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    dailyDeadlineHour?: SortOrder
    dailyDeadlineMinute?: SortOrder
    gracePeriodMinutes?: SortOrder
    timeZone?: SortOrder
    dueDate?: SortOrder
    completedAt?: SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
  }

  export type PromiseAvgOrderByAggregateInput = {
    id?: SortOrder
    dailyDeadlineHour?: SortOrder
    dailyDeadlineMinute?: SortOrder
    gracePeriodMinutes?: SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
  }

  export type PromiseMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    gender?: SortOrder
    nextOfKin?: SortOrder
    address?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    promiseType?: SortOrder
    recurrenceFrequency?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    dailyDeadlineHour?: SortOrder
    dailyDeadlineMinute?: SortOrder
    gracePeriodMinutes?: SortOrder
    timeZone?: SortOrder
    dueDate?: SortOrder
    completedAt?: SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
  }

  export type PromiseMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    fullName?: SortOrder
    gender?: SortOrder
    nextOfKin?: SortOrder
    address?: SortOrder
    status?: SortOrder
    priority?: SortOrder
    promiseType?: SortOrder
    recurrenceFrequency?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    dailyDeadlineHour?: SortOrder
    dailyDeadlineMinute?: SortOrder
    gracePeriodMinutes?: SortOrder
    timeZone?: SortOrder
    dueDate?: SortOrder
    completedAt?: SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    notes?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
  }

  export type PromiseSumOrderByAggregateInput = {
    id?: SortOrder
    dailyDeadlineHour?: SortOrder
    dailyDeadlineMinute?: SortOrder
    gracePeriodMinutes?: SortOrder
    fulfilledCount?: SortOrder
    cancelledCount?: SortOrder
    categoryId?: SortOrder
    userId?: SortOrder
  }

  export type EnumPromiseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseStatus | EnumPromiseStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseStatusWithAggregatesFilter<$PrismaModel> | $Enums.PromiseStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromiseStatusFilter<$PrismaModel>
    _max?: NestedEnumPromiseStatusFilter<$PrismaModel>
  }

  export type EnumPromisePriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromisePriority | EnumPromisePriorityFieldRefInput<$PrismaModel>
    in?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumPromisePriorityWithAggregatesFilter<$PrismaModel> | $Enums.PromisePriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromisePriorityFilter<$PrismaModel>
    _max?: NestedEnumPromisePriorityFilter<$PrismaModel>
  }

  export type EnumPromiseTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseType | EnumPromiseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseTypeWithAggregatesFilter<$PrismaModel> | $Enums.PromiseType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromiseTypeFilter<$PrismaModel>
    _max?: NestedEnumPromiseTypeFilter<$PrismaModel>
  }

  export type EnumRecurrenceFrequencyNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RecurrenceFrequency | EnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    in?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRecurrenceFrequencyNullableWithAggregatesFilter<$PrismaModel> | $Enums.RecurrenceFrequency | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel>
    _max?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type PromiseScalarRelationFilter = {
    is?: PromiseWhereInput
    isNot?: PromiseWhereInput
  }

  export type PromiseOccurrencePromiseIdDueDateCompoundUniqueInput = {
    promiseId: number
    dueDate: Date | string
  }

  export type PromiseOccurrenceCountOrderByAggregateInput = {
    id?: SortOrder
    promiseId?: SortOrder
    dueDate?: SortOrder
    status?: SortOrder
    deadlineAt?: SortOrder
    graceDeadline?: SortOrder
    completedAt?: SortOrder
    notes?: SortOrder
    correctionReason?: SortOrder
    correctedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromiseOccurrenceAvgOrderByAggregateInput = {
    id?: SortOrder
    promiseId?: SortOrder
  }

  export type PromiseOccurrenceMaxOrderByAggregateInput = {
    id?: SortOrder
    promiseId?: SortOrder
    dueDate?: SortOrder
    status?: SortOrder
    deadlineAt?: SortOrder
    graceDeadline?: SortOrder
    completedAt?: SortOrder
    notes?: SortOrder
    correctionReason?: SortOrder
    correctedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromiseOccurrenceMinOrderByAggregateInput = {
    id?: SortOrder
    promiseId?: SortOrder
    dueDate?: SortOrder
    status?: SortOrder
    deadlineAt?: SortOrder
    graceDeadline?: SortOrder
    completedAt?: SortOrder
    notes?: SortOrder
    correctionReason?: SortOrder
    correctedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PromiseOccurrenceSumOrderByAggregateInput = {
    id?: SortOrder
    promiseId?: SortOrder
  }

  export type ProfileCreateNestedOneWithoutUserInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    connect?: ProfileWhereUniqueInput
  }

  export type PromiseCreateNestedManyWithoutUserInput = {
    create?: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput> | PromiseCreateWithoutUserInput[] | PromiseUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutUserInput | PromiseCreateOrConnectWithoutUserInput[]
    createMany?: PromiseCreateManyUserInputEnvelope
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
  }

  export type UserTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput> | UserTokenCreateWithoutUserInput[] | UserTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserTokenCreateOrConnectWithoutUserInput | UserTokenCreateOrConnectWithoutUserInput[]
    createMany?: UserTokenCreateManyUserInputEnvelope
    connect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
  }

  export type ProfileUncheckedCreateNestedOneWithoutUserInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    connect?: ProfileWhereUniqueInput
  }

  export type PromiseUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput> | PromiseCreateWithoutUserInput[] | PromiseUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutUserInput | PromiseCreateOrConnectWithoutUserInput[]
    createMany?: PromiseCreateManyUserInputEnvelope
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
  }

  export type UserTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput> | UserTokenCreateWithoutUserInput[] | UserTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserTokenCreateOrConnectWithoutUserInput | UserTokenCreateOrConnectWithoutUserInput[]
    createMany?: UserTokenCreateManyUserInputEnvelope
    connect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type ProfileUpdateOneWithoutUserNestedInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    upsert?: ProfileUpsertWithoutUserInput
    disconnect?: ProfileWhereInput | boolean
    delete?: ProfileWhereInput | boolean
    connect?: ProfileWhereUniqueInput
    update?: XOR<XOR<ProfileUpdateToOneWithWhereWithoutUserInput, ProfileUpdateWithoutUserInput>, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type PromiseUpdateManyWithoutUserNestedInput = {
    create?: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput> | PromiseCreateWithoutUserInput[] | PromiseUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutUserInput | PromiseCreateOrConnectWithoutUserInput[]
    upsert?: PromiseUpsertWithWhereUniqueWithoutUserInput | PromiseUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PromiseCreateManyUserInputEnvelope
    set?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    disconnect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    delete?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    update?: PromiseUpdateWithWhereUniqueWithoutUserInput | PromiseUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PromiseUpdateManyWithWhereWithoutUserInput | PromiseUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
  }

  export type UserTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput> | UserTokenCreateWithoutUserInput[] | UserTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserTokenCreateOrConnectWithoutUserInput | UserTokenCreateOrConnectWithoutUserInput[]
    upsert?: UserTokenUpsertWithWhereUniqueWithoutUserInput | UserTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserTokenCreateManyUserInputEnvelope
    set?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    disconnect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    delete?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    connect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    update?: UserTokenUpdateWithWhereUniqueWithoutUserInput | UserTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserTokenUpdateManyWithWhereWithoutUserInput | UserTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserTokenScalarWhereInput | UserTokenScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ProfileUncheckedUpdateOneWithoutUserNestedInput = {
    create?: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    connectOrCreate?: ProfileCreateOrConnectWithoutUserInput
    upsert?: ProfileUpsertWithoutUserInput
    disconnect?: ProfileWhereInput | boolean
    delete?: ProfileWhereInput | boolean
    connect?: ProfileWhereUniqueInput
    update?: XOR<XOR<ProfileUpdateToOneWithWhereWithoutUserInput, ProfileUpdateWithoutUserInput>, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type PromiseUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput> | PromiseCreateWithoutUserInput[] | PromiseUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutUserInput | PromiseCreateOrConnectWithoutUserInput[]
    upsert?: PromiseUpsertWithWhereUniqueWithoutUserInput | PromiseUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PromiseCreateManyUserInputEnvelope
    set?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    disconnect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    delete?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    update?: PromiseUpdateWithWhereUniqueWithoutUserInput | PromiseUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PromiseUpdateManyWithWhereWithoutUserInput | PromiseUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
  }

  export type UserTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput> | UserTokenCreateWithoutUserInput[] | UserTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserTokenCreateOrConnectWithoutUserInput | UserTokenCreateOrConnectWithoutUserInput[]
    upsert?: UserTokenUpsertWithWhereUniqueWithoutUserInput | UserTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserTokenCreateManyUserInputEnvelope
    set?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    disconnect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    delete?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    connect?: UserTokenWhereUniqueInput | UserTokenWhereUniqueInput[]
    update?: UserTokenUpdateWithWhereUniqueWithoutUserInput | UserTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserTokenUpdateManyWithWhereWithoutUserInput | UserTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserTokenScalarWhereInput | UserTokenScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutUserTokensInput = {
    create?: XOR<UserCreateWithoutUserTokensInput, UserUncheckedCreateWithoutUserTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutUserTokensInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutUserTokensNestedInput = {
    create?: XOR<UserCreateWithoutUserTokensInput, UserUncheckedCreateWithoutUserTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutUserTokensInput
    upsert?: UserUpsertWithoutUserTokensInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutUserTokensInput, UserUpdateWithoutUserTokensInput>, UserUncheckedUpdateWithoutUserTokensInput>
  }

  export type UserCreateNestedOneWithoutProfileInput = {
    create?: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutProfileInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutProfileNestedInput = {
    create?: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    connectOrCreate?: UserCreateOrConnectWithoutProfileInput
    upsert?: UserUpsertWithoutProfileInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProfileInput, UserUpdateWithoutProfileInput>, UserUncheckedUpdateWithoutProfileInput>
  }

  export type PromiseCreateNestedManyWithoutCategoryInput = {
    create?: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput> | PromiseCreateWithoutCategoryInput[] | PromiseUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutCategoryInput | PromiseCreateOrConnectWithoutCategoryInput[]
    createMany?: PromiseCreateManyCategoryInputEnvelope
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
  }

  export type PromiseUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput> | PromiseCreateWithoutCategoryInput[] | PromiseUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutCategoryInput | PromiseCreateOrConnectWithoutCategoryInput[]
    createMany?: PromiseCreateManyCategoryInputEnvelope
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
  }

  export type PromiseUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput> | PromiseCreateWithoutCategoryInput[] | PromiseUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutCategoryInput | PromiseCreateOrConnectWithoutCategoryInput[]
    upsert?: PromiseUpsertWithWhereUniqueWithoutCategoryInput | PromiseUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: PromiseCreateManyCategoryInputEnvelope
    set?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    disconnect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    delete?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    update?: PromiseUpdateWithWhereUniqueWithoutCategoryInput | PromiseUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: PromiseUpdateManyWithWhereWithoutCategoryInput | PromiseUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
  }

  export type PromiseUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput> | PromiseCreateWithoutCategoryInput[] | PromiseUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: PromiseCreateOrConnectWithoutCategoryInput | PromiseCreateOrConnectWithoutCategoryInput[]
    upsert?: PromiseUpsertWithWhereUniqueWithoutCategoryInput | PromiseUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: PromiseCreateManyCategoryInputEnvelope
    set?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    disconnect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    delete?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    connect?: PromiseWhereUniqueInput | PromiseWhereUniqueInput[]
    update?: PromiseUpdateWithWhereUniqueWithoutCategoryInput | PromiseUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: PromiseUpdateManyWithWhereWithoutCategoryInput | PromiseUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
  }

  export type CategoryCreateNestedOneWithoutPromisesInput = {
    create?: XOR<CategoryCreateWithoutPromisesInput, CategoryUncheckedCreateWithoutPromisesInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutPromisesInput
    connect?: CategoryWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutPromisesInput = {
    create?: XOR<UserCreateWithoutPromisesInput, UserUncheckedCreateWithoutPromisesInput>
    connectOrCreate?: UserCreateOrConnectWithoutPromisesInput
    connect?: UserWhereUniqueInput
  }

  export type PromiseOccurrenceCreateNestedManyWithoutPromiseInput = {
    create?: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput> | PromiseOccurrenceCreateWithoutPromiseInput[] | PromiseOccurrenceUncheckedCreateWithoutPromiseInput[]
    connectOrCreate?: PromiseOccurrenceCreateOrConnectWithoutPromiseInput | PromiseOccurrenceCreateOrConnectWithoutPromiseInput[]
    createMany?: PromiseOccurrenceCreateManyPromiseInputEnvelope
    connect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
  }

  export type PromiseOccurrenceUncheckedCreateNestedManyWithoutPromiseInput = {
    create?: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput> | PromiseOccurrenceCreateWithoutPromiseInput[] | PromiseOccurrenceUncheckedCreateWithoutPromiseInput[]
    connectOrCreate?: PromiseOccurrenceCreateOrConnectWithoutPromiseInput | PromiseOccurrenceCreateOrConnectWithoutPromiseInput[]
    createMany?: PromiseOccurrenceCreateManyPromiseInputEnvelope
    connect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
  }

  export type EnumPromiseStatusFieldUpdateOperationsInput = {
    set?: $Enums.PromiseStatus
  }

  export type EnumPromisePriorityFieldUpdateOperationsInput = {
    set?: $Enums.PromisePriority
  }

  export type EnumPromiseTypeFieldUpdateOperationsInput = {
    set?: $Enums.PromiseType
  }

  export type NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput = {
    set?: $Enums.RecurrenceFrequency | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CategoryUpdateOneRequiredWithoutPromisesNestedInput = {
    create?: XOR<CategoryCreateWithoutPromisesInput, CategoryUncheckedCreateWithoutPromisesInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutPromisesInput
    upsert?: CategoryUpsertWithoutPromisesInput
    connect?: CategoryWhereUniqueInput
    update?: XOR<XOR<CategoryUpdateToOneWithWhereWithoutPromisesInput, CategoryUpdateWithoutPromisesInput>, CategoryUncheckedUpdateWithoutPromisesInput>
  }

  export type UserUpdateOneRequiredWithoutPromisesNestedInput = {
    create?: XOR<UserCreateWithoutPromisesInput, UserUncheckedCreateWithoutPromisesInput>
    connectOrCreate?: UserCreateOrConnectWithoutPromisesInput
    upsert?: UserUpsertWithoutPromisesInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutPromisesInput, UserUpdateWithoutPromisesInput>, UserUncheckedUpdateWithoutPromisesInput>
  }

  export type PromiseOccurrenceUpdateManyWithoutPromiseNestedInput = {
    create?: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput> | PromiseOccurrenceCreateWithoutPromiseInput[] | PromiseOccurrenceUncheckedCreateWithoutPromiseInput[]
    connectOrCreate?: PromiseOccurrenceCreateOrConnectWithoutPromiseInput | PromiseOccurrenceCreateOrConnectWithoutPromiseInput[]
    upsert?: PromiseOccurrenceUpsertWithWhereUniqueWithoutPromiseInput | PromiseOccurrenceUpsertWithWhereUniqueWithoutPromiseInput[]
    createMany?: PromiseOccurrenceCreateManyPromiseInputEnvelope
    set?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    disconnect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    delete?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    connect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    update?: PromiseOccurrenceUpdateWithWhereUniqueWithoutPromiseInput | PromiseOccurrenceUpdateWithWhereUniqueWithoutPromiseInput[]
    updateMany?: PromiseOccurrenceUpdateManyWithWhereWithoutPromiseInput | PromiseOccurrenceUpdateManyWithWhereWithoutPromiseInput[]
    deleteMany?: PromiseOccurrenceScalarWhereInput | PromiseOccurrenceScalarWhereInput[]
  }

  export type PromiseOccurrenceUncheckedUpdateManyWithoutPromiseNestedInput = {
    create?: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput> | PromiseOccurrenceCreateWithoutPromiseInput[] | PromiseOccurrenceUncheckedCreateWithoutPromiseInput[]
    connectOrCreate?: PromiseOccurrenceCreateOrConnectWithoutPromiseInput | PromiseOccurrenceCreateOrConnectWithoutPromiseInput[]
    upsert?: PromiseOccurrenceUpsertWithWhereUniqueWithoutPromiseInput | PromiseOccurrenceUpsertWithWhereUniqueWithoutPromiseInput[]
    createMany?: PromiseOccurrenceCreateManyPromiseInputEnvelope
    set?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    disconnect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    delete?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    connect?: PromiseOccurrenceWhereUniqueInput | PromiseOccurrenceWhereUniqueInput[]
    update?: PromiseOccurrenceUpdateWithWhereUniqueWithoutPromiseInput | PromiseOccurrenceUpdateWithWhereUniqueWithoutPromiseInput[]
    updateMany?: PromiseOccurrenceUpdateManyWithWhereWithoutPromiseInput | PromiseOccurrenceUpdateManyWithWhereWithoutPromiseInput[]
    deleteMany?: PromiseOccurrenceScalarWhereInput | PromiseOccurrenceScalarWhereInput[]
  }

  export type PromiseCreateNestedOneWithoutOccurrencesInput = {
    create?: XOR<PromiseCreateWithoutOccurrencesInput, PromiseUncheckedCreateWithoutOccurrencesInput>
    connectOrCreate?: PromiseCreateOrConnectWithoutOccurrencesInput
    connect?: PromiseWhereUniqueInput
  }

  export type PromiseUpdateOneRequiredWithoutOccurrencesNestedInput = {
    create?: XOR<PromiseCreateWithoutOccurrencesInput, PromiseUncheckedCreateWithoutOccurrencesInput>
    connectOrCreate?: PromiseCreateOrConnectWithoutOccurrencesInput
    upsert?: PromiseUpsertWithoutOccurrencesInput
    connect?: PromiseWhereUniqueInput
    update?: XOR<XOR<PromiseUpdateToOneWithWhereWithoutOccurrencesInput, PromiseUpdateWithoutOccurrencesInput>, PromiseUncheckedUpdateWithoutOccurrencesInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumPromiseStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseStatus | EnumPromiseStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseStatusFilter<$PrismaModel> | $Enums.PromiseStatus
  }

  export type NestedEnumPromisePriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.PromisePriority | EnumPromisePriorityFieldRefInput<$PrismaModel>
    in?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumPromisePriorityFilter<$PrismaModel> | $Enums.PromisePriority
  }

  export type NestedEnumPromiseTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseType | EnumPromiseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseTypeFilter<$PrismaModel> | $Enums.PromiseType
  }

  export type NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.RecurrenceFrequency | EnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    in?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel> | $Enums.RecurrenceFrequency | null
  }

  export type NestedEnumPromiseStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseStatus | EnumPromiseStatusFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseStatus[] | ListEnumPromiseStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseStatusWithAggregatesFilter<$PrismaModel> | $Enums.PromiseStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromiseStatusFilter<$PrismaModel>
    _max?: NestedEnumPromiseStatusFilter<$PrismaModel>
  }

  export type NestedEnumPromisePriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromisePriority | EnumPromisePriorityFieldRefInput<$PrismaModel>
    in?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromisePriority[] | ListEnumPromisePriorityFieldRefInput<$PrismaModel>
    not?: NestedEnumPromisePriorityWithAggregatesFilter<$PrismaModel> | $Enums.PromisePriority
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromisePriorityFilter<$PrismaModel>
    _max?: NestedEnumPromisePriorityFilter<$PrismaModel>
  }

  export type NestedEnumPromiseTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PromiseType | EnumPromiseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PromiseType[] | ListEnumPromiseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPromiseTypeWithAggregatesFilter<$PrismaModel> | $Enums.PromiseType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPromiseTypeFilter<$PrismaModel>
    _max?: NestedEnumPromiseTypeFilter<$PrismaModel>
  }

  export type NestedEnumRecurrenceFrequencyNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RecurrenceFrequency | EnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    in?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.RecurrenceFrequency[] | ListEnumRecurrenceFrequencyFieldRefInput<$PrismaModel> | null
    not?: NestedEnumRecurrenceFrequencyNullableWithAggregatesFilter<$PrismaModel> | $Enums.RecurrenceFrequency | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel>
    _max?: NestedEnumRecurrenceFrequencyNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type ProfileCreateWithoutUserInput = {
    bio?: string | null
    fullName?: string | null
    phoneNumber?: string | null
    profileImage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type ProfileUncheckedCreateWithoutUserInput = {
    id?: number
    bio?: string | null
    fullName?: string | null
    phoneNumber?: string | null
    profileImage?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type ProfileCreateOrConnectWithoutUserInput = {
    where: ProfileWhereUniqueInput
    create: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
  }

  export type PromiseCreateWithoutUserInput = {
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category: CategoryCreateNestedOneWithoutPromisesInput
    occurrences?: PromiseOccurrenceCreateNestedManyWithoutPromiseInput
  }

  export type PromiseUncheckedCreateWithoutUserInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId: number
    occurrences?: PromiseOccurrenceUncheckedCreateNestedManyWithoutPromiseInput
  }

  export type PromiseCreateOrConnectWithoutUserInput = {
    where: PromiseWhereUniqueInput
    create: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput>
  }

  export type PromiseCreateManyUserInputEnvelope = {
    data: PromiseCreateManyUserInput | PromiseCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UserTokenCreateWithoutUserInput = {
    token: string
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type UserTokenUncheckedCreateWithoutUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type UserTokenCreateOrConnectWithoutUserInput = {
    where: UserTokenWhereUniqueInput
    create: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput>
  }

  export type UserTokenCreateManyUserInputEnvelope = {
    data: UserTokenCreateManyUserInput | UserTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ProfileUpsertWithoutUserInput = {
    update: XOR<ProfileUpdateWithoutUserInput, ProfileUncheckedUpdateWithoutUserInput>
    create: XOR<ProfileCreateWithoutUserInput, ProfileUncheckedCreateWithoutUserInput>
    where?: ProfileWhereInput
  }

  export type ProfileUpdateToOneWithWhereWithoutUserInput = {
    where?: ProfileWhereInput
    data: XOR<ProfileUpdateWithoutUserInput, ProfileUncheckedUpdateWithoutUserInput>
  }

  export type ProfileUpdateWithoutUserInput = {
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ProfileUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    bio?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    profileImage?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PromiseUpsertWithWhereUniqueWithoutUserInput = {
    where: PromiseWhereUniqueInput
    update: XOR<PromiseUpdateWithoutUserInput, PromiseUncheckedUpdateWithoutUserInput>
    create: XOR<PromiseCreateWithoutUserInput, PromiseUncheckedCreateWithoutUserInput>
  }

  export type PromiseUpdateWithWhereUniqueWithoutUserInput = {
    where: PromiseWhereUniqueInput
    data: XOR<PromiseUpdateWithoutUserInput, PromiseUncheckedUpdateWithoutUserInput>
  }

  export type PromiseUpdateManyWithWhereWithoutUserInput = {
    where: PromiseScalarWhereInput
    data: XOR<PromiseUpdateManyMutationInput, PromiseUncheckedUpdateManyWithoutUserInput>
  }

  export type PromiseScalarWhereInput = {
    AND?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
    OR?: PromiseScalarWhereInput[]
    NOT?: PromiseScalarWhereInput | PromiseScalarWhereInput[]
    id?: IntFilter<"Promise"> | number
    title?: StringFilter<"Promise"> | string
    description?: StringNullableFilter<"Promise"> | string | null
    fullName?: StringFilter<"Promise"> | string
    gender?: StringFilter<"Promise"> | string
    nextOfKin?: StringNullableFilter<"Promise"> | string | null
    address?: StringNullableFilter<"Promise"> | string | null
    status?: EnumPromiseStatusFilter<"Promise"> | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFilter<"Promise"> | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFilter<"Promise"> | $Enums.PromiseType
    recurrenceFrequency?: EnumRecurrenceFrequencyNullableFilter<"Promise"> | $Enums.RecurrenceFrequency | null
    startDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    dailyDeadlineHour?: IntNullableFilter<"Promise"> | number | null
    dailyDeadlineMinute?: IntNullableFilter<"Promise"> | number | null
    gracePeriodMinutes?: IntFilter<"Promise"> | number
    timeZone?: StringFilter<"Promise"> | string
    dueDate?: DateTimeNullableFilter<"Promise"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"Promise"> | Date | string | null
    fulfilledCount?: IntFilter<"Promise"> | number
    cancelledCount?: IntFilter<"Promise"> | number
    notes?: StringNullableFilter<"Promise"> | string | null
    createdAt?: DateTimeFilter<"Promise"> | Date | string
    updatedAt?: DateTimeFilter<"Promise"> | Date | string
    categoryId?: IntFilter<"Promise"> | number
    userId?: IntFilter<"Promise"> | number
  }

  export type UserTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: UserTokenWhereUniqueInput
    update: XOR<UserTokenUpdateWithoutUserInput, UserTokenUncheckedUpdateWithoutUserInput>
    create: XOR<UserTokenCreateWithoutUserInput, UserTokenUncheckedCreateWithoutUserInput>
  }

  export type UserTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: UserTokenWhereUniqueInput
    data: XOR<UserTokenUpdateWithoutUserInput, UserTokenUncheckedUpdateWithoutUserInput>
  }

  export type UserTokenUpdateManyWithWhereWithoutUserInput = {
    where: UserTokenScalarWhereInput
    data: XOR<UserTokenUpdateManyMutationInput, UserTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type UserTokenScalarWhereInput = {
    AND?: UserTokenScalarWhereInput | UserTokenScalarWhereInput[]
    OR?: UserTokenScalarWhereInput[]
    NOT?: UserTokenScalarWhereInput | UserTokenScalarWhereInput[]
    id?: IntFilter<"UserToken"> | number
    token?: StringFilter<"UserToken"> | string
    userId?: IntFilter<"UserToken"> | number
    createdAt?: DateTimeFilter<"UserToken"> | Date | string
    expiresAt?: DateTimeFilter<"UserToken"> | Date | string
    updatedAt?: DateTimeNullableFilter<"UserToken"> | Date | string | null
  }

  export type UserCreateWithoutUserTokensInput = {
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileCreateNestedOneWithoutUserInput
    promises?: PromiseCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutUserTokensInput = {
    id?: number
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    promises?: PromiseUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutUserTokensInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutUserTokensInput, UserUncheckedCreateWithoutUserTokensInput>
  }

  export type UserUpsertWithoutUserTokensInput = {
    update: XOR<UserUpdateWithoutUserTokensInput, UserUncheckedUpdateWithoutUserTokensInput>
    create: XOR<UserCreateWithoutUserTokensInput, UserUncheckedCreateWithoutUserTokensInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutUserTokensInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutUserTokensInput, UserUncheckedUpdateWithoutUserTokensInput>
  }

  export type UserUpdateWithoutUserTokensInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUpdateOneWithoutUserNestedInput
    promises?: PromiseUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutUserTokensInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    promises?: PromiseUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateWithoutProfileInput = {
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    promises?: PromiseCreateNestedManyWithoutUserInput
    userTokens?: UserTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProfileInput = {
    id?: number
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    promises?: PromiseUncheckedCreateNestedManyWithoutUserInput
    userTokens?: UserTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProfileInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
  }

  export type UserUpsertWithoutProfileInput = {
    update: XOR<UserUpdateWithoutProfileInput, UserUncheckedUpdateWithoutProfileInput>
    create: XOR<UserCreateWithoutProfileInput, UserUncheckedCreateWithoutProfileInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProfileInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProfileInput, UserUncheckedUpdateWithoutProfileInput>
  }

  export type UserUpdateWithoutProfileInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    promises?: PromiseUpdateManyWithoutUserNestedInput
    userTokens?: UserTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProfileInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    promises?: PromiseUncheckedUpdateManyWithoutUserNestedInput
    userTokens?: UserTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type PromiseCreateWithoutCategoryInput = {
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutPromisesInput
    occurrences?: PromiseOccurrenceCreateNestedManyWithoutPromiseInput
  }

  export type PromiseUncheckedCreateWithoutCategoryInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: number
    occurrences?: PromiseOccurrenceUncheckedCreateNestedManyWithoutPromiseInput
  }

  export type PromiseCreateOrConnectWithoutCategoryInput = {
    where: PromiseWhereUniqueInput
    create: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput>
  }

  export type PromiseCreateManyCategoryInputEnvelope = {
    data: PromiseCreateManyCategoryInput | PromiseCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type PromiseUpsertWithWhereUniqueWithoutCategoryInput = {
    where: PromiseWhereUniqueInput
    update: XOR<PromiseUpdateWithoutCategoryInput, PromiseUncheckedUpdateWithoutCategoryInput>
    create: XOR<PromiseCreateWithoutCategoryInput, PromiseUncheckedCreateWithoutCategoryInput>
  }

  export type PromiseUpdateWithWhereUniqueWithoutCategoryInput = {
    where: PromiseWhereUniqueInput
    data: XOR<PromiseUpdateWithoutCategoryInput, PromiseUncheckedUpdateWithoutCategoryInput>
  }

  export type PromiseUpdateManyWithWhereWithoutCategoryInput = {
    where: PromiseScalarWhereInput
    data: XOR<PromiseUpdateManyMutationInput, PromiseUncheckedUpdateManyWithoutCategoryInput>
  }

  export type CategoryCreateWithoutPromisesInput = {
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type CategoryUncheckedCreateWithoutPromisesInput = {
    id?: number
    name: string
    description?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type CategoryCreateOrConnectWithoutPromisesInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutPromisesInput, CategoryUncheckedCreateWithoutPromisesInput>
  }

  export type UserCreateWithoutPromisesInput = {
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileCreateNestedOneWithoutUserInput
    userTokens?: UserTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutPromisesInput = {
    id?: number
    name?: string | null
    email: string
    password?: string | null
    isAdmin?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string | null
    profile?: ProfileUncheckedCreateNestedOneWithoutUserInput
    userTokens?: UserTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutPromisesInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutPromisesInput, UserUncheckedCreateWithoutPromisesInput>
  }

  export type PromiseOccurrenceCreateWithoutPromiseInput = {
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromiseOccurrenceUncheckedCreateWithoutPromiseInput = {
    id?: number
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromiseOccurrenceCreateOrConnectWithoutPromiseInput = {
    where: PromiseOccurrenceWhereUniqueInput
    create: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput>
  }

  export type PromiseOccurrenceCreateManyPromiseInputEnvelope = {
    data: PromiseOccurrenceCreateManyPromiseInput | PromiseOccurrenceCreateManyPromiseInput[]
    skipDuplicates?: boolean
  }

  export type CategoryUpsertWithoutPromisesInput = {
    update: XOR<CategoryUpdateWithoutPromisesInput, CategoryUncheckedUpdateWithoutPromisesInput>
    create: XOR<CategoryCreateWithoutPromisesInput, CategoryUncheckedCreateWithoutPromisesInput>
    where?: CategoryWhereInput
  }

  export type CategoryUpdateToOneWithWhereWithoutPromisesInput = {
    where?: CategoryWhereInput
    data: XOR<CategoryUpdateWithoutPromisesInput, CategoryUncheckedUpdateWithoutPromisesInput>
  }

  export type CategoryUpdateWithoutPromisesInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type CategoryUncheckedUpdateWithoutPromisesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserUpsertWithoutPromisesInput = {
    update: XOR<UserUpdateWithoutPromisesInput, UserUncheckedUpdateWithoutPromisesInput>
    create: XOR<UserCreateWithoutPromisesInput, UserUncheckedCreateWithoutPromisesInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutPromisesInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutPromisesInput, UserUncheckedUpdateWithoutPromisesInput>
  }

  export type UserUpdateWithoutPromisesInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUpdateOneWithoutUserNestedInput
    userTokens?: UserTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutPromisesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    isAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    profile?: ProfileUncheckedUpdateOneWithoutUserNestedInput
    userTokens?: UserTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type PromiseOccurrenceUpsertWithWhereUniqueWithoutPromiseInput = {
    where: PromiseOccurrenceWhereUniqueInput
    update: XOR<PromiseOccurrenceUpdateWithoutPromiseInput, PromiseOccurrenceUncheckedUpdateWithoutPromiseInput>
    create: XOR<PromiseOccurrenceCreateWithoutPromiseInput, PromiseOccurrenceUncheckedCreateWithoutPromiseInput>
  }

  export type PromiseOccurrenceUpdateWithWhereUniqueWithoutPromiseInput = {
    where: PromiseOccurrenceWhereUniqueInput
    data: XOR<PromiseOccurrenceUpdateWithoutPromiseInput, PromiseOccurrenceUncheckedUpdateWithoutPromiseInput>
  }

  export type PromiseOccurrenceUpdateManyWithWhereWithoutPromiseInput = {
    where: PromiseOccurrenceScalarWhereInput
    data: XOR<PromiseOccurrenceUpdateManyMutationInput, PromiseOccurrenceUncheckedUpdateManyWithoutPromiseInput>
  }

  export type PromiseOccurrenceScalarWhereInput = {
    AND?: PromiseOccurrenceScalarWhereInput | PromiseOccurrenceScalarWhereInput[]
    OR?: PromiseOccurrenceScalarWhereInput[]
    NOT?: PromiseOccurrenceScalarWhereInput | PromiseOccurrenceScalarWhereInput[]
    id?: IntFilter<"PromiseOccurrence"> | number
    promiseId?: IntFilter<"PromiseOccurrence"> | number
    dueDate?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    status?: EnumPromiseStatusFilter<"PromiseOccurrence"> | $Enums.PromiseStatus
    deadlineAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    graceDeadline?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    completedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    notes?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctionReason?: StringNullableFilter<"PromiseOccurrence"> | string | null
    correctedAt?: DateTimeNullableFilter<"PromiseOccurrence"> | Date | string | null
    createdAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
    updatedAt?: DateTimeFilter<"PromiseOccurrence"> | Date | string
  }

  export type PromiseCreateWithoutOccurrencesInput = {
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    category: CategoryCreateNestedOneWithoutPromisesInput
    user: UserCreateNestedOneWithoutPromisesInput
  }

  export type PromiseUncheckedCreateWithoutOccurrencesInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId: number
    userId: number
  }

  export type PromiseCreateOrConnectWithoutOccurrencesInput = {
    where: PromiseWhereUniqueInput
    create: XOR<PromiseCreateWithoutOccurrencesInput, PromiseUncheckedCreateWithoutOccurrencesInput>
  }

  export type PromiseUpsertWithoutOccurrencesInput = {
    update: XOR<PromiseUpdateWithoutOccurrencesInput, PromiseUncheckedUpdateWithoutOccurrencesInput>
    create: XOR<PromiseCreateWithoutOccurrencesInput, PromiseUncheckedCreateWithoutOccurrencesInput>
    where?: PromiseWhereInput
  }

  export type PromiseUpdateToOneWithWhereWithoutOccurrencesInput = {
    where?: PromiseWhereInput
    data: XOR<PromiseUpdateWithoutOccurrencesInput, PromiseUncheckedUpdateWithoutOccurrencesInput>
  }

  export type PromiseUpdateWithoutOccurrencesInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneRequiredWithoutPromisesNestedInput
    user?: UserUpdateOneRequiredWithoutPromisesNestedInput
  }

  export type PromiseUncheckedUpdateWithoutOccurrencesInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type PromiseCreateManyUserInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    categoryId: number
  }

  export type UserTokenCreateManyUserInput = {
    id?: number
    token: string
    createdAt?: Date | string
    expiresAt?: Date | string
    updatedAt?: Date | string | null
  }

  export type PromiseUpdateWithoutUserInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneRequiredWithoutPromisesNestedInput
    occurrences?: PromiseOccurrenceUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: IntFieldUpdateOperationsInput | number
    occurrences?: PromiseOccurrenceUncheckedUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    categoryId?: IntFieldUpdateOperationsInput | number
  }

  export type UserTokenUpdateWithoutUserInput = {
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserTokenUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type UserTokenUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    token?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type PromiseCreateManyCategoryInput = {
    id?: number
    title: string
    description?: string | null
    fullName: string
    gender: string
    nextOfKin?: string | null
    address?: string | null
    status?: $Enums.PromiseStatus
    priority?: $Enums.PromisePriority
    promiseType?: $Enums.PromiseType
    recurrenceFrequency?: $Enums.RecurrenceFrequency | null
    startDate?: Date | string | null
    endDate?: Date | string | null
    dailyDeadlineHour?: number | null
    dailyDeadlineMinute?: number | null
    gracePeriodMinutes?: number
    timeZone?: string
    dueDate?: Date | string | null
    completedAt?: Date | string | null
    fulfilledCount?: number
    cancelledCount?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    userId: number
  }

  export type PromiseUpdateWithoutCategoryInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutPromisesNestedInput
    occurrences?: PromiseOccurrenceUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseUncheckedUpdateWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: IntFieldUpdateOperationsInput | number
    occurrences?: PromiseOccurrenceUncheckedUpdateManyWithoutPromiseNestedInput
  }

  export type PromiseUncheckedUpdateManyWithoutCategoryInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    fullName?: StringFieldUpdateOperationsInput | string
    gender?: StringFieldUpdateOperationsInput | string
    nextOfKin?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    priority?: EnumPromisePriorityFieldUpdateOperationsInput | $Enums.PromisePriority
    promiseType?: EnumPromiseTypeFieldUpdateOperationsInput | $Enums.PromiseType
    recurrenceFrequency?: NullableEnumRecurrenceFrequencyFieldUpdateOperationsInput | $Enums.RecurrenceFrequency | null
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    dailyDeadlineHour?: NullableIntFieldUpdateOperationsInput | number | null
    dailyDeadlineMinute?: NullableIntFieldUpdateOperationsInput | number | null
    gracePeriodMinutes?: IntFieldUpdateOperationsInput | number
    timeZone?: StringFieldUpdateOperationsInput | string
    dueDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fulfilledCount?: IntFieldUpdateOperationsInput | number
    cancelledCount?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    userId?: IntFieldUpdateOperationsInput | number
  }

  export type PromiseOccurrenceCreateManyPromiseInput = {
    id?: number
    dueDate: Date | string
    status?: $Enums.PromiseStatus
    deadlineAt?: Date | string | null
    graceDeadline?: Date | string | null
    completedAt?: Date | string | null
    notes?: string | null
    correctionReason?: string | null
    correctedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PromiseOccurrenceUpdateWithoutPromiseInput = {
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromiseOccurrenceUncheckedUpdateWithoutPromiseInput = {
    id?: IntFieldUpdateOperationsInput | number
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PromiseOccurrenceUncheckedUpdateManyWithoutPromiseInput = {
    id?: IntFieldUpdateOperationsInput | number
    dueDate?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: EnumPromiseStatusFieldUpdateOperationsInput | $Enums.PromiseStatus
    deadlineAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    graceDeadline?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    completedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    correctionReason?: NullableStringFieldUpdateOperationsInput | string | null
    correctedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}